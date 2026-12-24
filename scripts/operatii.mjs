// Corecturile aplicate skillurilor externe după descărcare. Fiecare operație pică zgomotos
// dacă textul așteptat lipsește, ca o schimbare la sursă să nu treacă neobservată.
import fs from "node:fs";
import path from "node:path";

export function citesteFrontmatter(text) {
  const m = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) return {};
  const o = {}; const linii = m[1].split(/\r?\n/);
  for (let i = 0; i < linii.length; i++) {
    const k = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(linii[i]); if (!k) continue;
    let v = k[2];
    if (/^[>|][+-]?$/.test(v) || v === "") {
      const p = []; while (i + 1 < linii.length && /^(\s+|$)/.test(linii[i + 1])) p.push(linii[++i].trim());
      v = p.join(" ").trim();
    } else while (i + 1 < linii.length && /^\s+\S/.test(linii[i + 1]) && !/^\s+-\s/.test(linii[i + 1])) v += " " + linii[++i].trim();
    o[k[1]] = /^".*"$/.test(v) ? JSON.parse(v) : v.replace(/^'(.*)'$/, "$1").replace(/''/g, "'");
  }
  return o;
}

// scoate o cheie din frontmatter, cu tot cu valoarea pe mai multe rânduri
function faraCheie(text, cheie) {
  const m = /^(\uFEFF?---\r?\n)([\s\S]*?)(\r?\n---)/.exec(text);
  const l = m[2].split(/\r?\n/); const i = l.findIndex((x) => x.startsWith(`${cheie}:`));
  if (i < 0) return null;
  let j = i + 1; while (j < l.length && /^(\s|$)/.test(l[j])) j++;
  l.splice(i, j - i);
  return m[1] + l.join("\n") + m[3] + text.slice(m[0].length);
}
const cuCheie = (text, cheie, v) => (faraCheie(text, cheie) ?? text).replace(/^(\uFEFF?---\r?\n)/, (a) => `${a}${cheie}: ${JSON.stringify(v)}\n`);

function toate(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? toate(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}
const eText = (f) => /\.(md|mdx|txt|js|mjs|cjs|ts|tsx|jsx|css|json|ya?ml|py|sh|html|toml)$/i.test(f);

export function aplicaOperatii(dir, s) {
  const cere = (ok, mesaj) => { if (!ok) throw new Error(`${s.nume}: corectura nu se mai potrivește: ${mesaj}`); };
  const editeaza = (f, fn) => {
    const p = path.join(dir, f); cere(fs.existsSync(p), `lipsește ${f}`);
    fs.writeFileSync(p, fn(fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n")));
  };
  for (const op of s.operatii || []) {
    if (op.op === "sterge") for (const f of op.cai) { const p = path.join(dir, f); cere(fs.existsSync(p), `lipsește ${f}`); fs.rmSync(p, { recursive: true, force: true }); }
    else if (op.op === "inlocuieste") editeaza(op.fisier, (t) => {
      const n = t.split(op.cauta).length - 1; cere(n > 0 && (!op.aparitii || n === op.aparitii), `„${op.cauta.slice(0, 60)}” apare de ${n} ori în ${op.fisier}`);
      return t.split(op.cauta).join(op.cu);
    });
    else if (op.op === "regex") {
      const re = new RegExp(op.cauta, op.steaguri || "g"); let n = 0;
      for (const f of op.fisier ? [path.join(dir, op.fisier)] : toate(dir).filter(eText)) {
        const t = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n"); const k = (t.match(re) || []).length;
        if (k) { n += k; fs.writeFileSync(f, t.replace(re, op.cu)); }
      }
      cere(n > 0, `/${op.cauta.slice(0, 60)}/ nu apare`);
    }
    else if (op.op === "linii") editeaza(op.fisier, (t) => { // șterge rândurile întregi care conțin textul
      const l = t.split("\n"); const r = l.filter((x) => !op.contin.some((c) => x.includes(c))); cere(r.length < l.length, `niciun rând cu ${op.contin[0]}`); return r.join("\n");
    });
    else if (op.op === "sectiune") editeaza(op.fisier, (t) => { // șterge un titlu și tot ce ține de el
      const l = t.split("\n"); const i = l.findIndex((x) => x.replace(/^#+\s*/, "").trim() === op.titlu && x.startsWith("#")); cere(i >= 0, `lipsește secțiunea „${op.titlu}”`);
      const niv = /^#+/.exec(l[i])[0].length; let j = i + 1, cod = false;
      for (; j < l.length; j++) { if (/^\s*```/.test(l[j])) cod = !cod; const h = !cod && /^(#+)\s/.exec(l[j]); if (h && h[1].length <= niv) break; }
      l.splice(i, j - i, ...(op.cu ? [op.cu, ""] : [])); return l.join("\n");
    });
    else if (op.op === "muta-sectiuni") { // mută secțiuni întregi, neschimbate, într-un fișier de referință; în locul lor rămâne trimiterea
      const mutate = [];
      const ancora = (x) => x.trim().toLowerCase().replace(/[`*]/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
      editeaza(op.fisier, (t) => {
        const l = t.split("\n");
        op.titluri.forEach((titlu, nr) => {
          const i = l.findIndex((x) => /^#+\s/.test(x) && x.replace(/^#+\s*/, "").trim() === titlu); cere(i >= 0, `lipsește secțiunea „${titlu}”`);
          const niv = /^#+/.exec(l[i])[0].length; let j = i + 1, cod = false;
          for (; j < l.length; j++) { if (/^\s*```/.test(l[j])) cod = !cod; const h = !cod && /^(#+)\s/.exec(l[j]); if (h && h[1].length <= niv) break; }
          mutate.push(...l.splice(i, j - i, ...(nr ? [] : [l[i], "", op.cu, ""])));
        });
        // legăturile din textul mutat pornesc acum din folderul references/
        const titluri = new Set(mutate.filter((x) => /^#+\s/.test(x)).map((x) => ancora(x.replace(/^#+\s*/, ""))));
        const nou = mutate.join("\n").replace(/\]\(references\//g, "](").replace(/\]\(#([^)]+)\)/g, (m, a) => (titluri.has(a) ? m : `](../${op.fisier}#${a})`));
        const p = path.join(dir, op.in); cere(!fs.existsSync(p), `${op.in} există deja`);
        fs.writeFileSync(p, `# ${op.titlu}\n\n${nou.trim()}\n`);
        return l.join("\n").replace(/\]\(#([^)]+)\)/g, (m, a) => (titluri.has(a) && ancora(op.titluri[0]) !== a ? `](${op.in}#${a})` : m));
      });
    }
    else if (op.op === "frontmatter-sterge") editeaza("SKILL.md", (t) => { const r = faraCheie(t, op.cheie); cere(r !== null, `lipsește ${op.cheie}`); return r; });
    else if (op.op === "frontmatter-pune") editeaza("SKILL.md", (t) => cuCheie(t, op.cheie, op.valoare));
    else if (op.op === "dupa-frontmatter") editeaza("SKILL.md", (t) => t.replace(/^(\uFEFF?---\n[\s\S]*?\n---\n)/, (a) => `${a}\n${op.text}\n`));
    else if (op.op === "cuprins") { // listă „fișier: titlu”, ca skillul să caute local
      const baza = path.join(dir, op.folder);
      const randuri = toate(baza).filter((f) => f.endsWith(".md")).sort().map((f) => {
        const t = /^#\s+(.+)$/m.exec(fs.readFileSync(f, "utf8"));
        return `- [${op.folder}/${path.relative(baza, f).split(path.sep).join("/")}](${op.folder}/${path.relative(baza, f).split(path.sep).join("/")}): ${t ? t[1].trim() : path.basename(f, ".md")}`;
      });
      cere(randuri.length > 0, `folder gol ${op.folder}`);
      fs.writeFileSync(path.join(dir, op.fisier), `# ${op.titlu}\n\n${randuri.join("\n")}\n`);
    }
    else if (op.op === "fisier-nou") fs.writeFileSync(path.join(dir, op.fisier), op.text);
    else throw new Error(`${s.nume}: operație necunoscută ${op.op}`);
  }
  if (s.tip === "extern") {
    editeaza("SKILL.md", (t) => { t = cuCheie(t, "name", s.nume); return s.descriere ? cuCheie(t, "description", s.descriere) : t; });
    for (const rau of s.interzis || []) for (const f of toate(dir).filter(eText))
      cere(!fs.readFileSync(f, "utf8").includes(rau), `„${rau}” a rămas în ${path.relative(dir, f)}`);
  }
}
