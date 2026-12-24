---
name: refactor
description: "Îmbunătățește structura codului fără să schimbe comportamentul: aplică raportul audit-calitate, elimină cod mort confirmat, rulează testele la fiecare pas."
disable-model-invocation: true
---

# /refactor

 Refactorizează pe baza `docs/audit/quality/audit-calitate.md`. **Comportamentul aplicației nu se schimbă.**

 ## Pași
 1. Cere raportul de audit. Dacă nu există sau codul s-a schimbat după el (`git diff --name-only <Commit> -- . ":(exclude)docs" ":(exclude)*.md"` sau fișiere noi în `git status --short`), spune-mi să rulez `/audit-calitate`.
 2. Rulează build-ul și toate testele **înainte**. Dacă testele nu trec deja, oprește-te: refactorizarea cere o bază verde.
 3. Dacă o zonă de refactorizat nu are teste, scrie mai întâi **teste de caracterizare**: rulezi codul actual pe intrări reale și fixezi exact ce întoarce, inclusiv ciudățeniile, sau lasă-o neatinsă și notează asta.
 4. Lucrează în pași mici, un tip de schimbare o dată. Mutarea și modificarea nu se fac în același pas. După fiecare pas: build, lint, tipuri, teste. Dacă ceva eșuează, anulează pasul.
 5. Ce faci: reorganizarea fișierelor, spargerea componentelor și funcțiilor mari, extragerea logicii duplicate, clarificarea denumirilor, eliminarea codului mort **doar dacă inutilitatea e confirmată în raport**, eliminarea dependențelor neutilizate confirmate.
 6. Ce nu faci: nu schimba API-uri publice, rute, formatul datelor sau comportamentul vizibil; nu șterge cod ca să scazi numărul de linii; nu amesteca refactorizarea cu funcționalități noi.

 ## Reguli
- Înainte de orice modificare, rulează build-ul și testele existente și notează starea de pornire.
- Repară în ordinea severității: Blocker, Critical, High, apoi Medium. Low doar dacă e trivial.
- Respectă stack-ul și arhitectura existente. Nu adăuga dependențe fără motiv. Nu schimba designul fără motiv.
- Nu modifica ce funcționează și nu e menționat în rapoarte.
- Nu ascunde problemele: fără `overflow: hidden` de mascare, `try/catch` gol, `@ts-ignore`, `eslint-disable`, teste șterse sau slăbite, verificări de securitate dezactivate.
- După fiecare grup de modificări rulează build, lint, verificarea de tipuri și testele. Dacă ceva se strică, repară sau anulează modificarea.
- Nu face commit decât dacă ți se cere explicit.
- Scrie un jurnal al modificărilor (ce, de ce, în ce fișiere, ce a rămas nerezolvat). La final spune-mi să rulez din nou auditul corespunzător, într-o sesiune nouă.

 Jurnalul se scrie în `docs/audit/quality/refactor-log.md`. Pentru acest skill, începe jurnalul cu aceleași linii `STATUS:` / `Commit:` / `Data:` / `Dovezi:` ca la rapoarte; `PASS` înseamnă că testele trec identic înainte și după. Recomandă-mi să rulez din nou `/audit-calitate`.
