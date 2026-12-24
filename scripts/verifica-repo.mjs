#!/usr/bin/env node
// Verifică repo-ul: skilluri, listă, legături, tabele generate, secrete și căi personale.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { genereaza } from "./genereaza-docs.mjs";
import { verificaSkill } from "./stack.mjs";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lock = JSON.parse(fs.readFileSync(path.join(R, "stack.lock.json"), "utf8"));
const cat = JSON.parse(fs.readFileSync(path.join(R, "catalog.json"), "utf8"));
const erori = [];
const cere = (ok, mesaj) => { if (!ok) erori.push(mesaj); };
const toate = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name === ".git" || e.name === "node_modules" ? [] : e.isDirectory() ? toate(path.join(d, e.name)) : [path.join(d, e.name)]));
const rel = (p) => path.relative(R, p).split(path.sep).join("/");
const fisiere = toate(R);
const md = fisiere.filter((f) => f.endsWith(".md"));
const text = new Map(fisiere.map((f) => [rel(f), fs.readFileSync(f, "utf8")]));

// 1. skilluri: nume unice, fișiere prezente, fără foldere uitate
const nume = new Set(lock.skilluri.map((s) => s.nume));
cere(nume.size === lock.skilluri.length, "stack.lock.json: nume dublate");
for (const s of lock.skilluri) {
  if (s.tip === "extern") { cere(/^[0-9a-f]{40}$/.test(s.sha), `${s.nume}: commit nefixat`); cere(!!s.licenta, `${s.nume}: fără licență`); continue; }
  try { verificaSkill(path.join(R, s.cale), s.nume); } catch (e) { erori.push(e.message); }
}
const cai = new Set(lock.skilluri.flatMap((s) => [s.cale, s.sablon].filter(Boolean)));
for (const f of fisiere.map(rel).filter((f) => /^skills\/[^/]+\/[^/]+\/SKILL\.md$/.test(f))) cere(cai.has(path.posix.dirname(f)), `${f}: nu e în stack.lock.json`);

// 2. catalogul: fiecare element are skill și tutorial, fiecare skill e în catalog
cere(cat.elemente.length === 100, `catalog.json: ${cat.elemente.length} elemente în loc de 100`);
for (const n of nume) cere(cat.skilluri.some((s) => s.nume === n), `catalog.json: lipsește ${n}`);
for (const e of cat.elemente) {
  cere(nume.has(e.skill), `${e.id} ${e.element}: skill inexistent ${e.skill}`);
  const t = text.get(`tutoriale/${e.tutorial}.md`);
  cere(t && new RegExp(`(\`/?|^/)${e.skill}(?![\\w-])`, "m").test(t), `${e.id} ${e.element}: tutoriale/${e.tutorial}.md nu numește ${e.skill}`);
}

// 3. trimiterile spre skilluri: orice `/nume` din documente trebuie să existe
const incorporate = new Set(["code-review", "skills", "help", "clear", "login", "logout", "doctor", "plugin", "mcp", "exit", "resume", "compact", "context", "permissions", "model", "status", "memory", "usage", "init", "rewind"]);
for (const [f, t] of text) {
  if (!f.endsWith(".md")) continue;
  for (const [, n] of t.matchAll(/(?:`|^)\/([a-z][a-z0-9-]+)(?=[ `\r\n])/gm)) cere(nume.has(n) || incorporate.has(n), `${f}: comandă necunoscută /${n}`);
}

// 3b. /site: ce pornește singur poate fi pornit de model și nu blochează Edit pentru pașii următori; ce scrie omul rămâne manual
const site = text.get("skills/14-proces/site/SKILL.md");
const antet = (n) => { const s = lock.skilluri.find((s) => s.nume === n); return s?.cale ? text.get(`${s.cale}/SKILL.md`).split(/^---$/m)[1] : ""; };
const manuale = new Set([...site.matchAll(/✋ `\/([a-z0-9-]+)`/g)].map((m) => m[1]).concat("pentest", "refactor"));
const automate = new Set([...site.matchAll(/▶ `([a-z0-9-]+)`/g)].map((m) => m[1]));
for (const n of ["backend-design", "backend-build", "write-tests", "e2e-testing", "bug-hunt", "documentation"]) cere(automate.has(n), `/site nu pornește singur ${n}`);
for (const n of manuale) cere(/^disable-model-invocation: true$/m.test(antet(n)), `${n}: trebuie să rămână manual (disable-model-invocation: true)`);
for (const [, n] of site.matchAll(/`([a-z][a-z0-9-]+)`/g)) if (nume.has(n) && !manuale.has(n)) cere(!/^(disable-model-invocation: true|disallowed-tools:.*)$/m.test(antet(n)), `${n}: /site îl cheamă, dar antetul îl oprește sau blochează unelte pentru restul turei`);

// 3c. modul nesupravegheat: pornește doar la cerere, iar confirmările importante nu pot dispărea din text
const nesupravegheat = site.split(/^## /m).find((x) => x.startsWith("Modul nesupravegheat")) ?? "";
cere(/^disable-model-invocation: true$/m.test(antet("site")), "site: trebuie să rămână pornit doar de om");
cere(/\*\*numai\*\* când utilizatorul cere explicit/.test(nesupravegheat), "/site: modul nesupravegheat trebuie să pornească doar la cerere explicită");
for (const x of ["plăți", "ștergeri", "publicare", "teste de atac"]) cere(nesupravegheat.includes(`\n| ${x} |`), `/site: modul nesupravegheat nu mai cere confirmare pentru ${x}`);

// 4. legături locale. La skillurile compuse, ghidurile apar abia la instalare: le verificăm față de lock
const compuse = new Map(lock.skilluri.filter((s) => s.sablon).map((s) => [s.sablon, new Set([
  ...(s.comasate || []).map((c) => `references/${path.posix.basename(c)}/ghid.md`),
  ...(s.operatii || []).filter((o) => o.op === "cuprins").map((o) => o.fisier)])]));
const dinCompus = (c) => [...compuse].some(([s, x]) => c.startsWith(`${s}/`) && x.has(c.slice(s.length + 1)));
for (const p of md) {
  const f = rel(p); const t = text.get(f).replace(/```[\s\S]*?```/g, "");
  for (const [, l] of t.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:|^[<$]/i.test(l)) continue;
    cere(fs.existsSync(path.join(path.dirname(p), l)) || dinCompus(path.posix.join(path.posix.dirname(f), l)), `${f}: legătură ruptă ${l}`);
  }
}

// 4b. ancore: titlul spre care trimite legătura există
const ancora = (t) => t.trim().toLowerCase().replace(/[`*]/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
for (const p of md) for (const [, l, a] of text.get(rel(p)).matchAll(/\]\(([^)\s#]*)#([^)\s]+)\)/g)) {
  if (/^[a-z]+:/i.test(l)) continue;
  const tinta = rel(l ? path.join(path.dirname(p), l) : p);
  const titluri = [...(text.get(tinta) || "").replace(/```[\s\S]*?```/g, "").matchAll(/^#+\s+(.+)$/gm)].map((m) => ancora(m[1]));
  cere(titluri.includes(decodeURIComponent(a)), `${rel(p)}: ancoră ruptă ${l}#${a}`);
}

// 4c. comenzile și opțiunile instalatorului scrise în documente există
const ajutor = text.get("scripts/stack.mjs");
for (const [f, t] of text) if (f.endsWith(".md")) for (const [, r] of t.matchAll(/scripts\/stack\.mjs ([^\n`#]+)/g)) {
  const [c, ...o] = r.trim().split(/\s+/);
  cere(/^(instaleaza|verifica|dezinstaleaza|lista|actualizari)$/.test(c), `${f}: stack.mjs nu are comanda ${c}`);
  for (const x of o.filter((x) => x.startsWith("--"))) cere(ajutor.includes(`"${x}"`), `${f}: stack.mjs nu are opțiunea ${x}`);
}

for (const [f, t] of text) if (f.endsWith(".md")) for (const [, r] of t.matchAll(/(?:install\.ps1|sh install\.sh)((?: +[^\s`|]+)*)/g))
  for (const x of r.split(/\s+/).filter((x) => x.startsWith("--"))) cere(ajutor.includes(`"${x}"`), `${f}: instalatorul nu are opțiunea ${x}`);

// 5. tabelele sunt cele generate
for (const [f, t] of Object.entries(genereaza())) cere(text.get(f)?.replaceAll("\r\n", "\n") === t.replaceAll("\r\n", "\n"), `${f}: rulează node scripts/genereaza-docs.mjs`);

// 6. nimic privat
const interzise = [
  [/C:\\+Users\\+(?!<|NUME|nume)[\w.-]+/i, "cale personală"], [/\/(Users|home)\/(?!<|nume|NUME)[a-z][\w.-]+\//, "cale personală"],
  [/\b(sk|rk)_(live|test)_[0-9a-zA-Z]{16,}|\bsk-ant-[\w-]{16,}|\bsk-(proj-)?[0-9A-Za-z_-]{32,}|\bsb_secret_[\w-]{16,}|\beyJ[\w-]{20,}\.eyJ[\w-]{20,}|\bwhsec_[0-9a-zA-Z]{20,}|\bre_[0-9a-zA-Z]{20,}|\bAKIA[0-9A-Z]{16}\b|\bgh[pousr]_[0-9A-Za-z]{30,}|\bgithub_pat_\w{30,}|\bAIza[\w-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY/, "posibil secret"],
  [/^co-authored-by:/im, "coautor"], [/TODO|FIXME|lorem ipsum dolor/, "loc gol"],
];
for (const [f, t] of text) {
  if (f === "scripts/verifica-repo.mjs") continue;
  for (const [re, ce] of interzise) { const m = t.match(re); if (m && !(ce === "loc gol" && /^(skills\/(07|14)|stack\.lock)/.test(f))) erori.push(`${f}: ${ce}: ${ce === "posibil secret" ? "(ascuns)" : m[0].slice(0, 60)}`); }
}

console.log(`${lock.skilluri.length} skilluri, ${cat.elemente.length} elemente, ${fisiere.length} fișiere.`);
if (erori.length) { console.error(`${erori.length} probleme:\n- ${[...new Set(erori)].join("\n- ")}`); process.exitCode = 1; } else console.log("Totul e în regulă.");
