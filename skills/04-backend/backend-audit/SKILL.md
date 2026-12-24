---
name: backend-audit
description: "Verifică backendul: endpointuri, validare, acces între conturi, RLS, migrări, teste. Raport cu STATUS. Nu modifică codul."
---

# /backend-audit

 Verifică dacă backend-ul implementat este corect și conform designului din `docs/backend/design.md`. Nu modifica nimic în afară de raport.

 ## Pași
 1. Rulează instalarea, build-ul, migrările **de la zero** pe o bază goală, testele și acoperirea, dacă este configurată.
 2. Pornește backend-ul. Pentru fiecare endpoint din design, trimite cereri reale (`curl http://localhost:3000/... -X POST ...`, cu adresa imediat după `curl`, sau script) și verifică:
    - metoda HTTP și codurile de status corecte;
    - validarea: câmpuri lipsă, tipuri greșite, valori extreme, șiruri foarte lungi, caractere speciale;
    - autentificarea: fără token sau cu token invalid;
    - autorizarea: contul A încearcă să acceseze resursele contului B (IDOR), un utilizator obișnuit încearcă acțiuni de admin;
    - forma răspunsului și a erorilor, conform designului; fără stack trace sau detalii interne;
    - rate limiting unde este cerut.
 3. Fluxurile de autentificare: înregistrare, login, logout (sesiunea chiar se invalidează), resetare parolă, verificare e-mail, expirarea sesiunii.
 4. Baza de date: indexuri pe foreign keys și pe căutările frecvente, constrângeri prezente, interogări N+1 în cod, tranzacții unde operațiile sunt dependente.
 5. Cod: separarea responsabilităților, gestionarea erorilor, logging fără date sensibile, secrete în cod, discrepanțe între design și implementare.
 6. **Next.js:** cheamă fiecare Server Action direct, prin POST, fără sesiune și cu sesiunea altui utilizator. Verificarea din pagină sau din `proxy.ts` nu e o apărare.
 7. **Webhooks:** semnătură greșită (400), același eveniment de două ori și două livrări simultane: un singur efect.
 8. **RLS** (Supabase): pornit pe fiecare tabel din schemele expuse, cu politici testate cu două conturi. `npx supabase db advisors --local` nu are erori. Codul care folosește o conexiune directă trece peste RLS, deci verifică proprietarul în fiecare interogare.
 9. **Reguli Firebase** (Firestore și Storage): testele de reguli trec pe emulator, cu două conturi și un vizitator, la citire, listare, creare, modificare și ștergere. Evaluezi regulile cu lista din skill-ul `firebase` (`firebase-security-rules-auditor`); scor 1 sau 2 înseamnă cel puțin High. Admin SDK trece peste reguli, deci verifici proprietarul în fiecare acces de pe server.
 10. Lista endpoint-urilor din cod comparată cu cea din design: endpoint-uri lipsă sau nedocumentate.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.
 - Folosește doar baze de date și conturi de test, niciodată date reale.

 ## Raportul
Scrie raportul în `docs/audit/backend/backend-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
