---
name: audit-calitate
description: "Audit de calitate pe tot codul: complexitate, duplicare, cod mort, tipuri, erori. Raport cu STATUS. Nu modifică codul."
---

# /audit-calitate

 Revizuiește întregul cod. Nu modifica nimic în afară de raport.

 ## Pași
 1. Rulează lint-ul și verificarea de tipuri; notează rezultatele.
 2. Verifică și raportează probleme **reale**:
    - complexitatea: funcții și componente prea lungi sau cu prea multe ramuri;
    - duplicarea de logică;
    - separarea responsabilităților și limitele dintre module;
    - siguranța tipurilor: `any`, cast-uri forțate, tipuri lipsă;
    - gestionarea erorilor: erori înghițite, mesaje inutile, lipsa gestionării;
    - convențiile proiectului: denumiri, structura fișierelor, consecvența;
    - testele: zone importante fără teste.
 3. **Cod mort**: pentru fiecare candidat (export, fișier, funcție, componentă, dependență) arată dovada de neutilizare: căutare în tot proiectul, inclusiv importuri dinamice, referințe în șiruri, configurări și rute. Dacă este disponibil `knip` sau o unealtă similară, folosește-o ca punct de plecare, nu ca verdict. Ce nu e dovedit rămâne „De verificat".
 4. Dependențe neutilizate sau duplicate (confirmate).
 5. Pentru fiecare problemă: fișier:linie, de ce contează, soluție recomandată. Nu raporta preferințe de stil fără impact.
 6. Pentru o verificare doar a modificărilor curente există comanda încorporată `/code-review`. Auditul de aici privește tot codul.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/quality/audit-calitate.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
