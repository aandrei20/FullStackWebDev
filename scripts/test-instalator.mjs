#!/usr/bin/env node
// Testează instalatorul într-un folder temporar: nu suprascrie, nu șterge ce e al omului, se poate relua.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const stack = path.join(path.dirname(fileURLToPath(import.meta.url)), "stack.mjs");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "webstack test ")); // spațiu în cale, intenționat
const dest = path.join(temp, "claude"); const sk = path.join(dest, "skills");
const ruleaza = (...a) => { const r = spawnSync(process.execPath, [stack, ...a, "--destinatie", dest], { encoding: "utf8" }); return { cod: r.status, text: r.stdout + r.stderr }; };
const scrie = (n, t) => { fs.mkdirSync(path.join(sk, n), { recursive: true }); fs.writeFileSync(path.join(sk, n, "SKILL.md"), t); };
const citeste = (n) => fs.readFileSync(path.join(sk, n, "SKILL.md"), "utf8");
const foldere = () => fs.readdirSync(sk).sort();
let n = 0; const pas = (nume, f) => { f(); console.log(`ok ${++n} ${nume}`); };

try {
  scrie("al-meu", "skillul meu"); scrie("toolkit", "alt toolkit"); fs.writeFileSync(path.join(dest, "settings.json"), "{}");
  const alese = "site,toolkit,planificare,better-colors,gsap";

  pas("simularea nu scrie nimic", () => { const r = ruleaza("instaleaza", "--doar", alese, "--simulare"); assert.equal(r.cod, 0, r.text); assert.deepEqual(foldere(), ["al-meu", "toolkit"]); });
  pas("instalează și nu atinge un skill existent cu același nume", () => {
    const r = ruleaza("instaleaza", "--doar", alese); assert.equal(r.cod, 0, r.text);
    assert.deepEqual(foldere(), ["al-meu", "better-colors", "gsap", "planificare", "site", "toolkit"]);
    assert.equal(citeste("toolkit"), "alt toolkit"); assert.match(r.text, /Neatinse.*toolkit/);
    assert.equal(fs.readFileSync(path.join(dest, "settings.json"), "utf8"), "{}");
  });
  pas("skillul extern are licență și proveniență", () => { const f = fs.readdirSync(path.join(sk, "better-colors")); assert.ok(f.some((x) => /^licen[sc]e/i.test(x)) && f.includes("PROVENIENTA.md")); });
  pas("a doua rulare nu face nimic", () => assert.match(ruleaza("instaleaza", "--doar", alese).text, /Nimic de făcut/));
  pas("verificarea trece", () => { const r = ruleaza("verifica"); assert.equal(r.cod, 0, r.text); assert.match(r.text, /4 skilluri verificate, 0 probleme/); });
  pas("un skill modificat de om nu e actualizat și nu e șters", () => {
    fs.appendFileSync(path.join(sk, "site", "SKILL.md"), "\nregula mea\n");
    assert.match(ruleaza("instaleaza", "--doar", alese).text, /le-ai modificat tu: site/);
    const r = ruleaza("dezinstaleaza"); assert.equal(r.cod, 0, r.text); assert.match(r.text, /Păstrate.*site/);
    assert.deepEqual(foldere(), ["al-meu", "site", "toolkit"]); assert.match(citeste("site"), /regula mea/); assert.equal(citeste("al-meu"), "skillul meu");
  });
  pas("dezinstalarea nu atinge un skill străin, nici cerut pe nume", () => { ruleaza("dezinstaleaza", "--doar", "al-meu,toolkit"); assert.deepEqual(foldere(), ["al-meu", "site", "toolkit"]); });
  pas("categoriile se aleg", () => { const r = ruleaza("instaleaza", "--categorii", "10", "--simulare"); assert.match(r.text, /operare/); assert.doesNotMatch(r.text, /better-colors/); });
  pas("un nume greșit e refuzat", () => assert.notEqual(ruleaza("instaleaza", "--doar", "nu-exista").cod, 0));
  console.log("Instalatorul a trecut toate testele.");
} finally { fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
