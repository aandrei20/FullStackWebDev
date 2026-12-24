---
name: backend-build
description: "Implementează backend-ul conform designului aprobat (schemă, API, autentificare, teste) sau repară probleme backend din rapoarte. Pornește doar din /site sau la cererea mea."
---

# /backend-build

 Are două moduri. Alege-l după situație.

 ## Modul 1: implementare
 1. Cere `docs/backend/design.md`. Dacă nu există, oprește-te și spune-mi să rulez `/backend-design`.
 2. Dacă prima linie nu este `APROBAT: da`, întreabă-mă dacă designul e aprobat. Doar cu confirmarea mea explicită, dată după ce am văzut designul, schimbi linia în `APROBAT: da` și continui. Un „da, mergem la blocul următor” spus înainte de design nu e o aprobare.
 3. Implementează în pași mici, în ordine: schema și migrările, modelele, autentificarea și autorizarea, endpoint-urile, integrarea cu frontend-ul. După fiecare pas rulează build-ul și testele.
 4. Cunoștințe: `backend-nextjs` (ordinea verificărilor, joburi, webhooks, căutare, cache), `plati-romania` și, după furnizorul din design: `supabase`, `postgres-database-migration`, `operare-date` (migrări și backup) sau `firebase` (reguli, sesiuni, fișiere, teste pe emulator). Cerințe obligatorii:
    - validarea tuturor datelor primite, la granița aplicației;
    - interogări parametrizate (fără concatenare de SQL);
    - parolele le ține furnizorul de autentificare; dacă le ții tu, doar ca hash cu algoritm dedicat (argon2id sau bcrypt), niciodată în clar;
    - sesiuni sau token-uri cu cookie-uri `HttpOnly`, `Secure`, `SameSite`; rate limiting pe login și resetare parolă;
    - verificarea proprietății resursei la fiecare acces (nu doar autentificarea);
    - erori în formatul din design, fără detalii interne către client;
    - logging fără parole, token-uri sau date personale;
    - niciun secret în cod: variabile de mediu și un `.env.example` cu nume, fără valori reale;
    - fără dependențe inutile.
 5. Scrie teste pentru fiecare endpoint: caz de succes, validare eșuată, neautentificat, neautorizat (alt utilizator), caz-limită. Rulează migrările de la zero pe o bază goală și testele complete. Pe Firebase, în loc de migrări: testele de reguli, pe emulator, cu un proiect `demo-…`. `deploy` pe proiectul real cere confirmarea mea.

 ## Modul 2: reparare
 Citește rapoartele cu STATUS diferit de PASS din `docs/audit/backend/` și problemele marcate `[backend]` din `docs/audit/testing/` și `docs/audit/release/`. Repară în ordinea severității, cu un test de regresie pentru fiecare bug reparat.

 ## Reguli
- Înainte de orice modificare, rulează build-ul și testele existente și notează starea de pornire.
- Repară în ordinea severității: Blocker, Critical, High, apoi Medium. Low doar dacă e trivial.
- Respectă stack-ul și arhitectura existente. Nu adăuga dependențe fără motiv. Nu schimba designul fără motiv.
- Nu modifica ce funcționează și nu e menționat în rapoarte.
- Nu ascunde problemele: fără `overflow: hidden` de mascare, `try/catch` gol, `@ts-ignore`, `eslint-disable`, teste șterse sau slăbite, verificări de securitate dezactivate.
- După fiecare grup de modificări rulează build, lint, verificarea de tipuri și testele. Dacă ceva se strică, repară sau anulează modificarea.
- Nu face commit decât dacă ți se cere explicit.
- Scrie un jurnal al modificărilor (ce, de ce, în ce fișiere, ce a rămas nerezolvat). La final spune-mi să rulez din nou auditul corespunzător, într-o sesiune nouă.

 Lucrezi **doar în backend**; nu schimba designul frontend. Dacă o schimbare cere modificarea contractului de API, spune-mi și actualizează `docs/backend/design.md`.
 Jurnalul se scrie în `docs/audit/backend/backend-build-log.md`.
