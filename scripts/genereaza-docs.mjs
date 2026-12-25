#!/usr/bin/env node
// Rescrie tabelele din README.md, GHID.md și tot THIRD_PARTY.md din stack.lock.json și catalog.json.
// Textul din afara marcajelor <!-- tabel:nume --> … <!-- /tabel --> rămâne neatins.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const citeste = (f) => fs.readFileSync(path.join(R, f), "utf8");
const lock = JSON.parse(citeste("stack.lock.json"));
const cat = JSON.parse(citeste("catalog.json"));
const autori = JSON.parse(citeste("autori.json"));
const dinLock = new Map(lock.skilluri.map((s) => [s.nume, s]));
const sigur = (t) => t.replaceAll("|", "\\|").replaceAll("<", "&lt;");

function tabelElemente() {
  let t = "", anterior = "";
  for (const e of cat.elemente) {
    if (e.categorie !== anterior) { t += `\n### ${e.id.split(".")[0]}. ${e.categorie}\n\n| Element | Skill | Ajută și | Unealta | Tutorial |\n|---|---|---|---|---|\n`; anterior = e.categorie; }
    const s = dinLock.get(e.skill);
    t += `| ${e.element} | \`/${e.skill}\`${s.optional ? " (opțional)" : ""} | ${e.altele.map((x) => `\`${x}\``).join(", ") || "–"} | ${sigur(e.unealta)} | [${e.tutorial}](tutoriale/${e.tutorial}.md) |\n`;
  }
  return t;
}

function tabelSkilluri() {
  let t = "", n = 0;
  cat.blocuri.forEach((bloc, i) => {
    t += `\n### ${i === 0 ? "Oricând" : `Blocul ${i}: ${bloc}`}\n\n| Ordine | Comanda | Ce face | Când |\n|---|---|---|---|\n`;
    for (const s of cat.skilluri.filter((s) => s.bloc === i)) {
      const l = dinLock.get(s.nume);
      t += `| ${++n} | \`/${s.nume}\`${l.optional ? " (opțional)" : ""} | ${sigur(s.ce)} | ${sigur(s.cand)} |\n`;
    }
  });
  return t;
}

function tertePartiDoc() {
  const surse = new Map();
  for (const s of lock.skilluri.filter((s) => s.tip === "extern")) surse.set(s.sursa, [...(surse.get(s.sursa) || []), s]);
  let t = `# Autori și licențe

Skillurile de mai jos sunt scrise de alții. **Nu se află în acest repo.** Instalatorul le descarcă de la sursă, la commitul fixat, le schimbă numele, descrierea și câteva pasaje, apoi pune lângă ele licența autorului și fișierul \`PROVENIENTA.md\`. Corecturile sunt scrise în \`stack.lock.json\`, la câmpul \`operatii\`.

Mulțumim autorilor. Problemele apărute din corecturile noastre se raportează aici, nu la ei.

| Autor | Repo și commit | Licență | Drepturi de autor | Skilluri |
|---|---|---|---|---|
`;
  for (const [r, l] of [...surse].sort(([a], [b]) => a.localeCompare(b))) {
    const a = autori[r];
    if (!a) throw new Error(`autori.json: lipsește ${r}`);
    t += `| ${a.autor} | [${r}](https://github.com/${r}/tree/${l[0].sha}) \`${l[0].sha.slice(0, 7)}\` | ${[...new Set(l.map((s) => s.licenta))].join("; ")} | ${sigur(a.drepturi)} | ${l.map((s) => `\`${s.nume}\``).join(", ")} |\n`;
  }
  return `${t}
## Observații

- **Apache-2.0** cere păstrarea licenței, a fișierului NOTICE și marcarea modificărilor. Instalatorul copiază licența și NOTICE, iar modificările sunt marcate în \`PROVENIENTA.md\`.
- **vercel-labs/agent-skills** declară licența MIT în README și în fiecare skill, dar nu are un fișier LICENSE.
- Regulile folosite de Semgrep au licența lor (Semgrep Rules License) și nu sunt incluse aici. Citește-o înainte să scanezi codul unui client: https://semgrep.dev/legal/rules-license/
- **Serverul MCP Blender Lab** (GPL-3.0-or-later, https://projects.blender.org/lab/blender_mcp) nu e inclus: îl instalezi separat, după tutorialul 3D. Scripturile din \`skills/03-frontend/miscare-3d/retete/blender/\` sunt scrise aici.
- Bibliotecile recomandate (React, Three.js, GSAP și altele) se instalează cu npm în proiectul tău și au licențele lor. Skill-ul \`legal-ro\` arată cum le verifici.

## Ce e scris aici

Fișierele din \`skills/\`, \`scripts/\`, \`tutoriale/\` și \`config/\` sunt sub [MIT](LICENSE).
`;
}

function pune(fisier, nume, continut) {
  const t = citeste(fisier);
  const re = new RegExp(`(<!-- tabel:${nume} -->)[\\s\\S]*?(<!-- /tabel -->)`);
  if (!re.test(t)) throw new Error(`${fisier}: lipsește marcajul tabel:${nume}`);
  return t.replace(re, (m, a, b) => `${a}\n${continut}\n${b}`);
}

export function genereaza() {
  return {
    "README.md": pune("README.md", "elemente", tabelElemente()),
    "GHID.md": pune("GHID.md", "skilluri", tabelSkilluri()),
    "THIRD_PARTY.md": tertePartiDoc(),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const [f, t] of Object.entries(genereaza())) { fs.writeFileSync(path.join(R, f), t); console.log(`scris ${f}`); }
}
