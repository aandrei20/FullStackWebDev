---
name: frontend-fix
description: "Repară problemele frontend din rapoartele de audit (funcționale, UI/UX, responsive, accesibilitate, bug-uri și performanță marcate frontend). Doar frontend."
disable-model-invocation: true
---

# /frontend-fix

 Repară problemele frontend raportate. Lucrezi **doar în frontend**; nu atinge backend-ul, baza de date sau configurația de infrastructură.

 ## Ce citești
 Rapoartele cu `STATUS` diferit de PASS din `docs/audit/frontend/`, plus problemele marcate `[frontend]` din `docs/audit/testing/` (bug-hunt) și `docs/audit/release/` (performanță, SEO). Dacă frontend-ul s-a schimbat după raport (`git diff --name-only <Commit> -- . ":(exclude)docs" ":(exclude)*.md"` sau fișiere noi în `git status --short`), spune-mi înainte să continui.

 ## Specific frontend
 - Păstrează identitatea vizuală existentă. Nu schimba arbitrar designul.
 - Probleme responsive: repară cauza (flex/grid, `min-width: 0`, unități relative, `clamp()`, breakpoint-uri), nu masca cu `overflow: hidden`. După reparații, retestează cele 9 lățimi (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px).
 - Accesibilitate: HTML semantic înaintea ARIA; adaugă ARIA doar unde e necesar.
 - Stări de încărcare, eroare și gol: folosește componentele și stilul existente.
 - Cunoștințe, după problemă: `better-layout`, `better-accessibility`, `better-typography`, `better-colors`, `shadcn`, `typescript-tailwind`, `stare-si-formulare`, `miscare-3d`.
 - Evită duplicarea codului; refolosește componentele existente.
 - Păstrează compatibilitatea cu backend-ul (contractele de API).

 ## Reguli
- Înainte de orice modificare, rulează build-ul și testele existente și notează starea de pornire.
- Repară în ordinea severității: Blocker, Critical, High, apoi Medium. Low doar dacă e trivial.
- Respectă stack-ul și arhitectura existente. Nu adăuga dependențe fără motiv. Nu schimba designul fără motiv.
- Nu modifica ce funcționează și nu e menționat în rapoarte.
- Nu ascunde problemele: fără `overflow: hidden` de mascare, `try/catch` gol, `@ts-ignore`, `eslint-disable`, teste șterse sau slăbite, verificări de securitate dezactivate.
- După fiecare grup de modificări rulează build, lint, verificarea de tipuri și testele. Dacă ceva se strică, repară sau anulează modificarea.
- Nu face commit decât dacă ți se cere explicit.
- Scrie un jurnal al modificărilor (ce, de ce, în ce fișiere, ce a rămas nerezolvat). La final spune-mi să rulez din nou auditul corespunzător, într-o sesiune nouă.

 Jurnalul se scrie în `docs/audit/frontend/frontend-fix-log.md`.
