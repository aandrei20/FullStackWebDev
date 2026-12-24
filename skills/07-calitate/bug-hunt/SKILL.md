---
name: bug-hunt
description: "Caută activ bug-uri reproductibile și regresii în frontend, backend, API și fluxuri: cazuri-limită, stare, validări, erori. Nu modifică codul. Pornește doar din /site sau la cererea mea."
---

# /bug-hunt

 Vânează bug-uri reproductibile. Nu modifica nimic în afară de raport.

 ## Pași
 1. Rulează testele existente și notează eșecurile.
 2. **Regresii**: citește rapoartele anterioare din `docs/audit/` și `git log` / `git diff` de la ultimul commit cu PASS. Reverifică fluxurile atinse de modificări și problemele raportate ca reparate.
 3. Rulează aplicația și explorează fluxurile cu Playwright și cereri directe către API. Încearcă, pentru fiecare flux:
    - date goale, foarte lungi, Unicode și caractere speciale, spații la capete, numere negative sau zero;
    - dublu-click și trimitere dublă, butonul înapoi, reîncărcare în mijlocul fluxului, mai multe tab-uri;
    - sesiune expirată, rețea lentă sau întreruptă, răspuns de eroare de la server;
    - ordinea neobișnuită a pașilor, acces direct la un pas intermediar;
    - fusuri orare, formate de dată și monedă, diacritice românești.
 4. Caută în cod: stare inconsistentă, condiții de cursă, erori înghițite, validări doar pe frontend, valori `null`/`undefined` neacoperite, memory leaks (event listeners, timere).
 5. Pentru bug-uri cu cauză neclară, folosește skill-ul `diagnosing-bugs`, dar fără să repari.
 6. Fiecare bug are: pași exacți de reproducere, rezultat așteptat vs. obținut, severitate și eticheta **`[frontend]`** sau **`[backend]`**, ca să fie reparat de `/frontend-fix` sau de `/backend-build` (mod reparare).
 7. Ce nu poți reproduce nu este un bug confirmat; trece-l în „De verificat".

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/testing/bug-hunt.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
