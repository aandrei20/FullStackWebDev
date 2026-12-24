#!/usr/bin/env node
// Amprenta codului, pentru proiecte fără Git: ține locul commitului din rapoarte.
// Rulezi din folderul proiectului: node <acest fișier> [folder]. Doar citește.
// Nu intră documentația, ce se generează la build, ce e în .gitignore și fișierele .env (în Git nici ele nu apar).
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const R = path.resolve(process.argv[2] ?? ".");
const GENERATE = new Set([".git", ".claude", ".security", "node_modules", ".next", ".turbo", ".vercel", "docs", "dist", "build", "out", "coverage", "playwright-report", "test-results"]);
const reguli = [];
if (fs.existsSync(path.join(R, ".gitignore"))) for (const brut of fs.readFileSync(path.join(R, ".gitignore"), "utf8").split(/\r?\n/)) {
  const l = brut.trim();
  if (!l || l.startsWith("#")) continue;
  const nu = l.startsWith("!"), corp = l.replace(/^!/, ""), doarFolder = corp.endsWith("/"), p = corp.replace(/\/$/, "");
  const ancorat = p.includes("/"), s = p.replace(/^\//, "");
  const re = s.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*\/?/g, "\u0000").replace(/\*/g, "[^/]*").replace(/\?/g, "[^/]").replace(/\u0000/g, "(?:.*/)?");
  reguli.push({ nu, doarFolder, re: new RegExp(`^${ancorat ? "" : "(?:.*/)?"}${re}$`) });
}
const ignorat = (rel, folder) => reguli.reduce((v, r) => (r.doarFolder && !folder ? v : r.re.test(rel) ? !r.nu : v), false);

const sarite = [], fisiere = [];
(function mergi(d) {
  for (const e of fs.readdirSync(path.join(R, d), { withFileTypes: true })) {
    const rel = d ? `${d}/${e.name}` : e.name;
    if (e.isDirectory()) { if ((!d && GENERATE.has(e.name)) || e.name === "node_modules" || ignorat(rel, true)) sarite.push(`${rel}/`); else mergi(rel); }
    else if (/^\.env(?!\.example$)/.test(e.name) || ignorat(rel, false)) sarite.push(rel);
    else if (!/\.md$/i.test(e.name)) fisiere.push(rel);
  }
})("");
if (!fisiere.length) { console.error("Niciun fișier de cod aici. Ești în folderul proiectului?"); process.exit(1); }
const h = createHash("sha256");
for (const f of fisiere.sort()) { const c = path.join(R, f); h.update(f).update("\0").update(fs.lstatSync(c).isSymbolicLink() ? fs.readlinkSync(c) : createHash("sha256").update(fs.readFileSync(c)).digest()); }
console.log(`fără git, amprenta ${h.digest("hex").slice(0, 16)}`);
console.error(`${fisiere.length} fișiere. Sărite: ${sarite.join(", ") || "nimic"}`);
