---
name: documentation
description: "Creează documentația tehnică reală a proiectului (README și docs): instalare, variabile de mediu, comenzi, teste, API, deployment. Verifică fiecare comandă. Pornește doar din /site sau la cererea mea."
---

# /documentation

 Creează documentația proiectului pe baza codului **real**. Modifici doar documentația (`README.md`, `docs/`), nu codul.

 ## Pași
 1. Citește proiectul și rapoartele din `docs/audit/start/` și `docs/backend/`.
 2. Scrie sau actualizează `README.md` cu: descriere pe scurt, stack-ul tehnologic, cerințe (versiuni), instalare, variabile de mediu (**doar nume** din `.env.example`, cu o explicație; fără valori), configurarea bazei de date și migrările, comenzile de dezvoltare, rulare de teste, build și deployment.
 3. Dacă există API: documentează endpoint-urile reale (metodă, cale, autentificare, cerere, răspuns, erori) în `docs/api.md`, extrase din cod, nu din imaginație.
 4. Deciziile importante și motivul lor merg în ADR-uri, cu skill-ul `documentation-and-adrs`.
 5. **Verifică fiecare comandă din documentație** rulând-o (instalare, dev, build, test). O comandă care nu merge se corectează sau se elimină.
 6. Nu documenta funcționalități care nu există. Nu include parole, token-uri, chei sau alte secrete. Nu menționa instrumente de AI în documentația proiectului.
 7. Păstrează tonul și limba proiectului (dacă README-ul existent e în engleză, rămâi în engleză).

 ## Reguli
- Scrii doar documentația și raportul; codul rămâne neatins.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/release/documentation.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
 Pentru acest skill, `PASS` înseamnă că toate comenzile documentate au fost rulate cu succes (listate la Dovezi).
