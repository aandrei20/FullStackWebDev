---
name: write-tests
description: "Scrie teste unitare și de integrare cu framework-ul existent: logică de business, validări, componente, hooks, API cu bază de test. Nu schimbă codul aplicației. Pornește doar din /site sau la cererea mea."
---

# /write-tests

 Scrie teste unitare și de integrare. Nu modifica codul aplicației, doar fișiere de test și configurarea testelor.

 ## Pași
 1. Detectează framework-ul de teste existent (Vitest, Jest, pytest etc.) și convențiile (unde stau testele, cum se numesc). Folosește-l. Dacă nu există niciunul, instalează Vitest pentru proiecte JavaScript/TypeScript și spune-mi asta.
 2. Rulează testele existente și notează starea de pornire.
 3. Prioritizează după risc: logica de business, validările, autentificarea și autorizarea, calculele, transformările de date, hooks și componente cu logică, handlere de API.
 4. Scrie teste care verifică **comportamentul**, nu implementarea: caz normal, cazuri-limită (gol, foarte mare, caractere speciale), erori, acces neautorizat.
 5. Teste de integrare: API cu baza de date de test, fluxuri de autentificare, formular către API. Folosește exclusiv date de test.
 6. **Baza de test** e un Postgres adevărat, nu un mock: PGlite (`@electric-sql/pglite`) pentru interogări, constrângeri și migrări, fără Docker; Supabase local pentru RLS, Auth și Storage. Pe Firebase: emulatorul, cu testele de reguli din skill-ul `firebase`. Fiecare test pornește curat (tranzacție anulată sau bază nouă).
    - **PGlite pe disc se strică dacă îl deschid două procese** (site-ul pornit și testele, sau doi lucrători Vitest). În teste îl ții în memorie, câte unul de fișier. Dacă aplicația folosește un folder, îi trebuie un lacăt luat înainte de deschidere, care dispare odată cu procesul (un canal local sau un port, nu un fișier rămas în urmă), și un test: a doua deschidere e refuzată cu un mesaj clar.
    - **Server Actions:** le chemi ca funcții, cu sesiunea înlocuită; testezi fără sesiune, cu alt utilizator, cu date greșite.
    - **Webhooks:** corp semnat corect, semnătură greșită, același eveniment de două ori, două livrări cu `Promise.all`.
    - **Servicii externe:** înlocuite cu MSW; testezi și 500, 429 și lipsa răspunsului.
    Sintaxa Vitest: skill-ul `vitest`. Întâi vezi testul picând din motivul așteptat, apoi îl faci să treacă.
 7. Un test care descoperă un bug nu se slăbește și codul aplicației nu se schimbă ca să treacă. Marchează testul ca eșuat cunoscut, documentează bug-ul în raport cu eticheta `[frontend]` sau `[backend]`.
 8. Rulează toate testele de mai multe ori (cel puțin de 2 ori) ca să depistezi teste instabile, apoi raportează acoperirea dacă e configurată.

 ## Reguli
- Scrii doar fișiere de test, configurarea testelor și raportul; codul aplicației rămâne neatins.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/testing/write-tests.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
 Pentru acest skill, `PASS` cere ca testele noi să treacă stabil; bug-urile descoperite rămân listate cu severitatea lor și cu eticheta de domeniu.
