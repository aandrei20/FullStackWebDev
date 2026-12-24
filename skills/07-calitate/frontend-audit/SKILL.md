---
name: frontend-audit
description: "Audit funcțional frontend: pagini, componente, formulare, navigare, build, lint. Raport cu STATUS. Nu modifică codul."
---

# /frontend-audit

 Auditează funcțional frontend-ul. Nu modifica nimic în afară de raport.

 ## Pași
 1. Rulează instalarea, build-ul, lint-ul, verificarea de tipuri și testele existente. Orice eroare este o constatare.
 2. Pornește aplicația (server de dezvoltare sau build de producție). Dacă nu pornește: Blocker, oprește-te și raportează.
 3. Fă lista tuturor paginilor și rutelor din cod. Pentru fiecare, deschide-o în browser cu Playwright (`playwright-cli` sau `@playwright/test`). Dacă nu ai niciun browser automatizat, STATUS este INCOMPLET.
 4. Pe fiecare pagină verifică:
    - se încarcă fără erori în consolă și fără cereri eșuate;
    - fiecare buton și link face ceva corect;
    - fiecare formular: trimitere validă, câmpuri goale, valori invalide, dublu-click pe trimitere;
    - navigarea: meniuri, înapoi/înainte, reîncărcare pe rută adâncă, pagină inexistentă (404);
    - stările de încărcare, eroare și gol.
 5. În cod caută: componente duplicate, componente nefolosite, props sau stare inconsistente, tipuri `any` excesive, `console.log` rămase, erori de gestionare a erorilor.
 6. Verifică dacă elementele din interfață au efect real (nu doar date mock) și notează ce depinde de un backend inexistent.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/frontend/frontend-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
