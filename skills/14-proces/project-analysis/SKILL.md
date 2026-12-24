---
name: project-analysis
description: "Analizează un proiect existent fără să-l modifice: tehnologii, arhitectură, funcționalități, lipsuri, stare build/teste. Prima comandă pe orice proiect."
disable-model-invocation: true
disallowed-tools: Edit
---

# /project-analysis

 Analizează întregul proiect și produce un raport tehnic. Nu modifica și nu șterge niciun fișier al proiectului.

 ## Pași
 1. **Identifică stack-ul**: citește `package.json` (sau echivalent), lockfile-ul, fișierele de configurare ale framework-ului și ale limbajului, `.env.example`, configurația CI, Dockerfile.
 2. **Harta aplicației**: paginile și rutele, componentele principale, API-urile existente (rute, handlere), modelele de date, schema bazei de date și migrările, autentificarea dacă există.
 3. **Dependențe**: numărul lor, cele directe vs. tranzitive, cele evident neutilizate, cele foarte vechi.
 4. **Funcționalități**: ce este implementat și funcțional, ce este incomplet (TODO, FIXME, handlere goale, date mock, butoane fără acțiune), ce lipsește față de ce sugerează interfața.
 5. **Stare de pornire**: rulează instalarea, build-ul, lint-ul, verificarea de tipuri și testele existente. Notează comenzile exacte și rezultatele. Dacă ceva nu merge, scrie asta ca fapt, nu îl repara.
 6. **Probleme arhitecturale** și lipsuri tehnice vizibile (structură, separarea responsabilităților, gestionarea stării, gestionarea erorilor).
 7. **Recomandare**: ce blocuri din toolkit se aplică acestui proiect și în ce ordine (de exemplu, un site static nu are nevoie de blocul Backend).

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/start/project-analysis.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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

 Pentru acest skill, `STATUS: PASS` înseamnă că analiza e completă și build-ul a rulat; problemele găsite sunt doar informative și nu blochează PASS. Folosește secțiuni: Stack, Arhitectură, Funcționalități, Stare build/teste, Probleme, Recomandare.

 La final, sugerează-mi (fără să modifici) să adaug `docs/audit/` în `.gitignore` dacă nu vreau rapoartele în repository.
