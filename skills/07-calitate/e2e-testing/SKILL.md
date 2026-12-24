---
name: e2e-testing
description: "Teste end-to-end cu Playwright, ca un utilizator real: înregistrare, login, navigare, formulare, CRUD, pagini protejate, scenarii negative. Pornește doar din /site sau la cererea mea."
---

# /e2e-testing

 Scrie și rulează teste end-to-end cu `@playwright/test`. Nu modifica codul aplicației.

 ## Pași
 1. Verifică Playwright: dacă lipsește, instalează `@playwright/test` ca dependență de dezvoltare și rulează `npx playwright install` (spune-mi ce ai instalat).
 2. Configurează (dacă nu există) `playwright.config`: `baseURL`, `webServer` care pornește aplicația, `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, proiecte pentru Chromium, Firefox, WebKit și două telefoane (`devices['Pixel 7']`, `devices['iPhone 15']`).
    Cum se scriu testele stabile (selectori după rol, fără pauze fixe, sesiune salvată, comparații vizuale): skill-ul `playwright-best-practices`.
 3. Testele stau în `e2e/`. Datele sunt de test și izolate; fiecare test pornește dintr-o stare cunoscută.
 4. Acoperă, doar ce există în aplicație:
    - înregistrare, login, logout, resetare parolă;
    - navigare între pagini și reîncărcare pe rute adânci;
    - pagini protejate: neautentificat este redirecționat; un rol fără drepturi este refuzat;
    - formulare: valid, invalid, câmpuri goale, trimitere dublă;
    - CRUD pe resursele principale;
    - dashboard și setările utilizatorului;
    - stări de eroare (server care nu răspunde, resursă inexistentă) și pagina 404.
 5. Scenarii negative pentru fiecare flux important, nu doar calea fericită.
 6. Rulează suita cu `--repeat-each=3` ca să depistezi instabilitatea. Testele instabile se repară sau se raportează, nu se ignoră. Copiile aceluiași test rulează în paralel și se pot încurca între ele: fiecare își face date proprii, cu `testInfo.repeatEachIndex` și `testInfo.parallelIndex` în nume. Dacă totuși rulezi cu `--workers=1`, scrii în raport de ce.
    - **Data și ora:** testul nu depinde de ziua în care rulează. Alegi momentul din ce oferă aplicația („prima zi liberă”), nu „mâine”, sau fixezi ceasul; încerci și o duminică, o sărbătoare legală și trecerea la ora de vară.
    - **Blocuri care reîncearcă** (`expect(async () => { … }).toPass()`): fiecare clic dinăuntru are limita lui, `click({ timeout: 1000 })`. Altfel un singur clic blocat consumă tot timpul și blocul nu mai reîncearcă.
 7. Salvează raportul HTML Playwright și referă capturile și traces pentru fiecare eșec în raport.
 8. Un eșec de test este o constatare (aplicație defectă) sau o problemă a testului. Decide care și spune-o. Nu slăbi testul ca să treacă.

 ## Reguli
- Scrii doar fișiere de test, configurarea Playwright și raportul; codul aplicației rămâne neatins.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/testing/e2e-testing.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

```
STATUS: PASS | FAIL | INCOMPLET
Commit: <rezultatul `git rev-parse --short HEAD`; fără Git, rândul dat de `node ~/.claude/skills/production-audit/scripts/amprenta.mjs`>
Data: <data de azi>
Probleme deschise: Blocker N | Critical N | High N | Medium N | Low N
Dovezi: <comenzile rulate și rezultatul fiecăreia, pe scurt>
```

Apoi fiecare problemă, cu: ID, severitate, fișier:linie, descriere, cum se reproduce, soluția recomandată.

Reguli pentru STATUS:
- `PASS` doar dacă Blocker, Critical și High sunt 0 **și** toate verificările din acest skill au rulat efectiv.
- `INCOMPLET` dacă o verificare nu a putut rula (unealtă lipsă, aplicația nu pornește). Spune care și cum se rezolvă. Nu o sări în tăcere.
- `FAIL` în orice alt caz.
- Nu scrie PASS fără dovezi reale (output de comenzi, capturi de ecran, fișier:linie).

## Severități
- **Blocker**: aplicația nu pornește sau nu se poate lansa; pierdere de date; secret real expus.
- **Critical**: vulnerabilitate exploatabilă fără cont; un flux principal este complet defect.
- **High**: funcționalitate importantă defectă; vulnerabilitate exploatabilă cu un cont; eroare frecventă vizibilă utilizatorului.
- **Medium**: defect cu ocolire simplă; degradare vizibilă, dar nu blocantă.
- **Low**: cosmetic sau îmbunătățire minoră.

Scrie raportul în limba română.
