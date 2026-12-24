#!/usr/bin/env node
// Instalatorul stackului. Merge la fel pe Windows, macOS și Linux; nu are dependențe.
// Reguli: nu suprascrie și nu șterge nimic ce nu a instalat chiar el, nemodificat.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { aplicaOperatii, citesteFrontmatter } from "./operatii.mjs";

const ruleaza = promisify(execFile);
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LOCK = JSON.parse(fs.readFileSync(path.join(REPO, "stack.lock.json"), "utf8"));

const AJUTOR = `Utilizare: node scripts/stack.mjs <comanda> [opțiuni]

Comenzi:
  instaleaza      instalează skillurile (cele deja existente nu sunt atinse)
  verifica        verifică ce e instalat: fișiere lipsă, modificate, nume greșite
  dezinstaleaza   scoate doar ce a instalat acest script și nu ai modificat
  lista           arată toate skillurile din stack
  actualizari     arată ce skilluri externe au versiuni mai noi la sursă

Opțiuni:
  --categorii 2,3,8     doar categoriile alese (1-15)
  --doar nume,nume      doar skillurile numite
  --cu-optionale        include și skillurile opționale
  --simulare            arată ce s-ar face, fără să scrie nimic
  --destinatie FOLDER   alt folder decât ~/.claude (pentru teste)
  --cache FOLDER        păstrează descărcările în folderul dat
`;

function citesteArgumente(argv) {
  const o = { comanda: argv[0] };
  const cuValoare = { "--categorii": "categorii", "--doar": "doar", "--destinatie": "destinatie", "--cache": "cache" };
  const simple = { "--cu-optionale": "cuOptionale", "--simulare": "simulare" };
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (cuValoare[a]) {
      const v = argv[++i];
      if (!v || v.startsWith("--")) throw new Error(`Opțiunea ${a} are nevoie de o valoare.`);
      o[cuValoare[a]] = v;
    } else if (simple[a]) o[simple[a]] = true;
    else throw new Error(`Opțiune necunoscută: ${a}\n\n${AJUTOR}`);
  }
  return o;
}

function alege(o) {
  let lista = LOCK.skilluri;
  if (o.doar) {
    const nume = o.doar.split(",").map((x) => x.trim()).filter(Boolean);
    const lipsa = nume.filter((n) => !lista.some((s) => s.nume === n));
    if (lipsa.length) throw new Error(`Nu există în stack: ${lipsa.join(", ")}. Vezi comanda „lista”.`);
    return lista.filter((s) => nume.includes(s.nume));
  }
  if (o.categorii) {
    const c = o.categorii.split(",").map(Number);
    if (c.some((n) => !Number.isInteger(n) || n < 1 || n > 15)) throw new Error("Categoriile sunt numere de la 1 la 15.");
    lista = lista.filter((s) => c.includes(s.categorie));
  }
  return o.cuOptionale ? lista : lista.filter((s) => !s.optional);
}

const radacina = (o) => path.resolve(o.destinatie || process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude"));
const caleManifest = (r) => path.join(r, "webstack-manifest.json");
const citesteManifest = (r) => (fs.existsSync(caleManifest(r)) ? JSON.parse(fs.readFileSync(caleManifest(r), "utf8")) : { skilluri: {} });

function fisiere(dir, baza = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? fisiere(p, baza) : [path.relative(baza, p).split(path.sep).join("/")];
  }).sort();
}
const sha256 = (x) => createHash("sha256").update(x).digest("hex");
const amprente = (dir) => Object.fromEntries(fisiere(dir).map((f) => [f, sha256(fs.readFileSync(path.join(dir, f)))]));
const identic = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const versiune = (s) => s.tip === "extern"
  ? sha256(JSON.stringify([s.sha, s.operatii, s.descriere, s.sablon ? amprente(path.join(REPO, s.sablon)) : null]))
  : sha256(JSON.stringify(amprente(path.join(REPO, s.cale))));

async function git(args, cwd) {
  try {
    return (await ruleaza("git", args, { cwd, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } })).stdout;
  } catch (e) {
    throw new Error(`git ${args[0]} a eșuat: ${(e.stderr || e.message).trim().split("\n").slice(-3).join(" ")}`);
  }
}

async function descarca(sursa, sha, cai, excluse, cache) {
  const dir = path.join(cache, `${sursa.replace("/", "__")}@${sha.slice(0, 12)}`);
  const gata = path.join(dir, ".git", "webstack-gata");
  const cheie = [...cai, ...excluse.map((e) => `!${e}`)].join("\n");
  if (fs.existsSync(gata) && fs.readFileSync(gata, "utf8") === cheie) return dir;
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  await git(["init", "-q"], dir);
  for (const [k, v] of [["core.autocrlf", "false"], ["core.longpaths", "true"], ["core.symlinks", "false"], ["remote.origin.url", `https://github.com/${sursa}.git`], ["remote.origin.promisor", "true"], ["remote.origin.partialclonefilter", "blob:none"]])
    await git(["config", k, v], dir);
  await git(["sparse-checkout", "set", "--no-cone", ...cai.map((c) => `/${c}`), "/LICENSE*", "/NOTICE*", ...excluse.map((c) => `!/${c}`)], dir);
  for (let i = 1; ; i++) {
    try { await git(["fetch", "-q", "--depth", "1", "--filter=blob:none", "origin", sha], dir); break; }
    catch (e) { if (i === 3) throw e; await new Promise((r) => setTimeout(r, i * 1500)); }
  }
  await git(["checkout", "-q", "FETCH_HEAD"], dir);
  const real = (await git(["rev-parse", "HEAD"], dir)).trim();
  if (real !== sha) throw new Error(`${sursa}: am primit ${real} în loc de ${sha}`);
  fs.writeFileSync(gata, cheie);
  return dir;
}

function construieste(s, clona, tinta) {
  if (s.tip !== "extern") {
    fs.cpSync(path.join(REPO, s.cale), tinta, { recursive: true });
  } else {
    if (s.comasate) {
      // mai multe skilluri externe pe aceeași temă devin unul singur, cu un cuprins scris de noi
      fs.cpSync(path.join(REPO, s.sablon), tinta, { recursive: true });
      for (const c of s.comasate) {
        const sub = path.join(tinta, "references", path.posix.basename(c));
        fs.cpSync(path.join(clona, c), sub, { recursive: true });
        fs.renameSync(path.join(sub, "SKILL.md"), path.join(sub, "ghid.md"));
      }
      // legăturile dintre skillurile comasate: spre ghid.md local, iar spre cele neincluse, la sursă
      const incluse = new Set(s.comasate.map((c) => path.posix.basename(c)));
      const parinte = path.posix.dirname(s.comasate[0]);
      for (const f of fisiere(tinta).filter((f) => f.startsWith("references/") && f.endsWith(".md"))) {
        const p = path.join(tinta, f); const t = fs.readFileSync(p, "utf8");
        const n = t.replace(/((?:\.\.\/)+)([\w-]+)\/SKILL\.md/g, (m, sus, x) => (incluse.has(x) ? `${sus}${x}/ghid.md` : `https://github.com/${s.sursa}/blob/${s.sha}/${parinte}/${x}/SKILL.md`))
          .replace(/\]\((\.\.\/|\.\/)?SKILL\.md/g, (m, sus = "") => `](${sus}ghid.md`);
        if (n !== t) fs.writeFileSync(p, n);
      }
    } else {
      fs.cpSync(path.join(clona, s.caleSursa), tinta, { recursive: true });
      if (s.sablon) fs.cpSync(path.join(REPO, s.sablon), tinta, { recursive: true });
      // trimiterile spre skilluri vecine, care nu sunt instalate, devin linkuri la sursă
      const parinte = path.posix.dirname(s.caleSursa).replace(/^\.$/, "");
      const baza = `https://github.com/${s.sursa}/blob/${s.sha}/${parinte ? `${parinte}/` : ""}`;
      for (const f of fs.readdirSync(tinta).filter((f) => f.endsWith(".md"))) {
        const p = path.join(tinta, f); const t = fs.readFileSync(p, "utf8");
        const n = t.replace(/\]\(\.\.\/([\w-]+\/[^)\s]+)\)/g, (m, c) => `](${baza}${c})`);
        if (n !== t) fs.writeFileSync(p, n);
      }
    }
    for (const f of fs.readdirSync(clona).filter((f) => /^(LICENSE|NOTICE)/i.test(f) && fs.statSync(path.join(clona, f)).isFile())) {
      const d = path.join(tinta, f);
      if (!fs.existsSync(d)) fs.copyFileSync(path.join(clona, f), d);
    }
  }
  aplicaOperatii(tinta, s);
  if (s.tip === "extern") {
    fs.writeFileSync(path.join(tinta, "PROVENIENTA.md"), `# ${s.nume}\n\n- Sursa: https://github.com/${s.sursa}/tree/${s.sha}\n- Licența: ${s.licenta}\n- Modificat la instalare de FullStackWebDev: numele, descrierea și ${(s.operatii || []).length} corecturi, scrise în \`stack.lock.json\`.\n`);
  }
  verificaSkill(tinta, s.nume);
}

export function verificaSkill(dir, nume) {
  const f = path.join(dir, "SKILL.md");
  if (!fs.existsSync(f)) throw new Error(`${nume}: lipsește SKILL.md`);
  const fm = citesteFrontmatter(fs.readFileSync(f, "utf8"));
  if (fm.name !== nume) throw new Error(`${nume}: în SKILL.md numele e „${fm.name}”`);
  if (!fm.description) throw new Error(`${nume}: lipsește descrierea`);
  if (fm.description.length > 1024) throw new Error(`${nume}: descriere de ${fm.description.length} caractere, maximum 1024`);
}

async function inParalel(lista, n, fn) {
  const coada = [...lista]; const rez = [];
  await Promise.all(Array.from({ length: n }, async () => { while (coada.length) rez.push(await fn(coada.shift())); }));
  return rez;
}

async function instaleaza(o) {
  const r = radacina(o); const man = citesteManifest(r); const alese = alege(o);
  const dirSk = path.join(r, "skills");
  const plan = { nou: [], actualizat: [], laZi: [], alTau: [], modificat: [] };
  for (const s of alese) {
    const d = path.join(dirSk, s.nume); const m = man.skilluri[s.nume];
    if (!fs.existsSync(d)) plan.nou.push(s);
    else if (!m) plan.alTau.push(s);
    else if (!identic(amprente(d), m.fisiere)) plan.modificat.push(s);
    else if (m.versiune === versiune(s)) plan.laZi.push(s);
    else plan.actualizat.push(s);
  }
  const deFacut = [...plan.nou, ...plan.actualizat];
  console.log(`Destinație: ${dirSk}`);
  console.log(`De instalat: ${plan.nou.length} | de actualizat: ${plan.actualizat.length} | deja la zi: ${plan.laZi.length}`);
  if (plan.alTau.length) console.log(`Neatinse, exista deja un skill cu același nume: ${plan.alTau.map((s) => s.nume).join(", ")}`);
  const iesite = Object.keys(man.skilluri).filter((n) => !LOCK.skilluri.some((s) => s.nume === n));
  if (iesite.length) console.log(`Nu mai fac parte din stack: ${iesite.join(", ")}. Le scoți cu: dezinstaleaza --doar ${iesite.join(",")}`);
  if (plan.modificat.length) console.log(`Neatinse, le-ai modificat tu: ${plan.modificat.map((s) => s.nume).join(", ")}`);
  if (o.simulare) { for (const s of deFacut) console.log(`  ar instala ${s.nume}`); return; }
  if (!deFacut.length) { console.log("Nimic de făcut."); return; }

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "webstack-"));
  const cache = o.cache ? path.resolve(o.cache) : path.join(temp, "descarcari");
  fs.mkdirSync(dirSk, { recursive: true });
  const esuate = [];
  try {
    const surse = new Map();
    for (const s of deFacut.filter((s) => s.tip === "extern")) {
      const k = `${s.sursa}@${s.sha}`; if (!surse.has(k)) surse.set(k, { sursa: s.sursa, sha: s.sha, cai: new Set(), excluse: new Set() });
      for (const c of s.comasate || [s.caleSursa]) surse.get(k).cai.add(c);
      for (const c of s.excluse || []) surse.get(k).excluse.add(c);
    }
    let n = 0; const clone = new Map();
    await inParalel(surse.entries(), 6, async ([k, v]) => {
      try { clone.set(k, await descarca(v.sursa, v.sha, [...v.cai].sort(), [...v.excluse].sort(), cache)); console.log(`[${++n}/${surse.size}] descărcat ${v.sursa}`); }
      catch (e) { clone.set(k, e); console.error(`[${++n}/${surse.size}] EROARE ${v.sursa}: ${e.message}`); }
    });
    for (const s of deFacut) {
      const clona = s.tip === "extern" ? clone.get(`${s.sursa}@${s.sha}`) : null;
      const lucru = path.join(temp, "construit", s.nume); const d = path.join(dirSk, s.nume);
      try {
        if (clona instanceof Error) throw clona;
        construieste(s, clona, lucru);
        const nou = amprente(lucru);
        // copiem lângă destinație, apoi redenumim: un eșec la mijloc nu lasă un skill pe jumătate
        const alaturi = path.join(dirSk, `.webstack-${s.nume}`);
        fs.rmSync(alaturi, { recursive: true, force: true });
        fs.cpSync(lucru, alaturi, { recursive: true });
        if (plan.actualizat.includes(s)) fs.rmSync(d, { recursive: true, force: true });
        fs.renameSync(alaturi, d);
        man.skilluri[s.nume] = { versiune: versiune(s), sursa: s.sursa || "propriu", sha: s.sha || null, fisiere: nou };
        man.repo = REPO; // folosit de /actualizeaza-stack
        fs.writeFileSync(caleManifest(r), JSON.stringify(man, null, 1));
      } catch (e) { esuate.push(s.nume); console.error(`EROARE ${s.nume}: ${e.message}`); }
    }
  } finally { fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
  console.log(`Instalate: ${deFacut.length - esuate.length} din ${deFacut.length}.`);
  if (esuate.length) { console.error(`Au eșuat: ${esuate.join(", ")}. Rulează din nou aceeași comandă; ce e deja instalat nu se reia.`); process.exitCode = 1; }
  else console.log("Gata. Închide și redeschide Claude Code, apoi scrie / ca să vezi skillurile.");
}

function verifica(o) {
  const r = radacina(o); const man = citesteManifest(r); const nume = Object.keys(man.skilluri);
  if (!nume.length) { console.log("Nu am găsit skilluri instalate de acest script."); process.exitCode = 1; return; }
  let probleme = 0, modificate = 0; const total = { n: 0 };
  for (const n of nume) {
    const d = path.join(r, "skills", n);
    try {
      if (!fs.existsSync(d)) throw new Error(`${n}: folderul lipsește`);
      verificaSkill(d, n); total.n += citesteFrontmatter(fs.readFileSync(path.join(d, "SKILL.md"), "utf8")).description.length;
      if (!identic(amprente(d), man.skilluri[n].fisiere)) { modificate++; console.log(`modificat de tine: ${n}`); }
    } catch (e) { probleme++; console.error(`PROBLEMĂ ${e.message}`); }
  }
  console.log(`${nume.length} skilluri verificate, ${probleme} probleme, ${modificate} modificate de tine. Descrieri: ${total.n} caractere.`);
  if (probleme) process.exitCode = 1;
}

function dezinstaleaza(o) {
  const r = radacina(o); const man = citesteManifest(r);
  const cerute = o.doar ? o.doar.split(",").map((n) => n.trim()) : null;
  const straine = (cerute || []).filter((n) => !man.skilluri[n]);
  if (straine.length) console.log(`Nu au fost instalate de acest script, rămân neatinse: ${straine.join(", ")}`);
  const alese = cerute ? new Set(cerute) : o.categorii ? new Set(alege({ ...o, cuOptionale: true }).map((s) => s.nume)) : null;
  let scoase = 0; const pastrate = [];
  for (const n of Object.keys(man.skilluri).filter((n) => !alese || alese.has(n))) {
    const d = path.join(r, "skills", n);
    if (fs.existsSync(d)) {
      if (!identic(amprente(d), man.skilluri[n].fisiere)) { pastrate.push(n); continue; }
      if (o.simulare) { console.log(`ar scoate ${n}`); continue; }
      fs.rmSync(d, { recursive: true, force: true });
    }
    if (!o.simulare) { delete man.skilluri[n]; scoase++; }
  }
  if (!o.simulare && scoase) {
    if (Object.keys(man.skilluri).length) fs.writeFileSync(caleManifest(r), JSON.stringify(man, null, 1));
    else fs.rmSync(caleManifest(r), { force: true });
  }
  console.log(`Scoase: ${scoase}.`);
  if (pastrate.length) console.log(`Păstrate, pentru că le-ai modificat: ${pastrate.join(", ")}`);
}

function lista(o) {
  const alese = alege({ ...o, cuOptionale: true });
  for (let c = 1; c <= 15; c++) {
    const x = alese.filter((s) => s.categorie === c); if (!x.length) continue;
    console.log(`\n${c}. ${LOCK.categorii[c - 1]}`);
    for (const s of x) console.log(`  /${s.nume}${s.optional ? " (opțional)" : ""} - ${s.sursa || "propriu"}`);
  }
  console.log(`\nTotal: ${alese.length}`);
}

async function actualizari(o) {
  const surse = new Map();
  for (const s of alege({ ...o, cuOptionale: true }).filter((s) => s.tip === "extern")) surse.set(s.sursa, [...(surse.get(s.sursa) || []), s]);
  const linii = await inParalel(surse.entries(), 8, async ([sursa, sk]) => {
    try {
      const cap = (await git(["ls-remote", `https://github.com/${sursa}.git`, "HEAD"], REPO)).slice(0, 40);
      return cap === sk[0].sha ? null : `${sursa} (${sk.map((s) => s.nume).join(", ")})\n   https://github.com/${sursa}/compare/${sk[0].sha.slice(0, 12)}...${cap.slice(0, 12)}`;
    } catch (e) { return `${sursa}: EROARE ${e.message}`; }
  });
  const noi = linii.filter(Boolean).sort();
  console.log(noi.length ? `Repo-uri cu modificări de la commitul fixat (${noi.length} din ${surse.size}):\n${noi.join("\n")}\n\nO modificare în repo nu înseamnă că s-a schimbat skillul. Folosește /actualizeaza-stack ca să decizi.` : "Toate sursele sunt la commitul fixat.");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const o = citesteArgumente(process.argv.slice(2));
    const c = { instaleaza, verifica, dezinstaleaza, lista, actualizari }[o.comanda];
    if (!c) { console.log(AJUTOR); process.exitCode = o.comanda && !/^(-h|--help|ajutor)$/.test(o.comanda) ? 2 : 0; } else await c(o);
  } catch (e) { console.error(e.message); process.exitCode = 2; }
}
