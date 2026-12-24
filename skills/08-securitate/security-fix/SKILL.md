---
name: security-fix
description: "Repară vulnerabilitățile CONFIRMATE din rapoartele de securitate, în ordinea severității, cu test de regresie și rescanare. Nu dezactivează protecții."
disable-model-invocation: true
---

# /security-fix

 Repară doar vulnerabilitățile **confirmate** din `docs/audit/security/` (security-audit și pentest). Ce e în „De verificat" sau marcat fals pozitiv nu se atinge; dacă ți se pare important, spune-mi.

 ## Specific securitate
 - Ordine: Critical, High, Medium, Low. Blocker primul.
 - Repară **cauza**, nu simptomul (de exemplu validare și parametrizare, nu un filtru care blochează un singur payload).
 - Pentru fiecare vulnerabilitate adaugă un test de regresie care eșuează înainte de reparație și trece după.
 - Dacă fix-ul presupune actualizarea unui pachet, nu face salturi de versiune majoră fără confirmarea mea.
 - Secretele găsite în istoricul Git: nu rescrie istoricul și nu șterge nimic; spune-mi că secretul trebuie **rotit** la furnizor și ce pași urmează (skill-ul `secrets-audit`).
 - După reparații, repetă scanările relevante (aceeași unealtă care a găsit problema) și arată rezultatul.
 - Orice vulnerabilitate neremediată rămâne în jurnal cu motivul.

 ## Reguli
- Înainte de orice modificare, rulează build-ul și testele existente și notează starea de pornire.
- Repară în ordinea severității: Blocker, Critical, High, apoi Medium. Low doar dacă e trivial.
- Respectă stack-ul și arhitectura existente. Nu adăuga dependențe fără motiv. Nu schimba designul fără motiv.
- Nu modifica ce funcționează și nu e menționat în rapoarte.
- Nu ascunde problemele: fără `overflow: hidden` de mascare, `try/catch` gol, `@ts-ignore`, `eslint-disable`, teste șterse sau slăbite, verificări de securitate dezactivate.
- După fiecare grup de modificări rulează build, lint, verificarea de tipuri și testele. Dacă ceva se strică, repară sau anulează modificarea.
- Nu face commit decât dacă ți se cere explicit.
- Scrie un jurnal al modificărilor (ce, de ce, în ce fișiere, ce a rămas nerezolvat). La final spune-mi să rulez din nou auditul corespunzător, într-o sesiune nouă.

 Jurnalul se scrie în `docs/audit/security/security-fix-log.md`. Recomandă-mi să rulez din nou `/security-audit` (și `/pentest` pentru cele găsite acolo), în sesiune nouă.
