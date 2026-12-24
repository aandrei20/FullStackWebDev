---
name: feature-completeness-audit
description: "Caută funcții lipsă sau promise: acțiuni fără pereche, butoane moarte, stări fără ieșire. Raport cu STATUS. Nu modifică codul."
---

# /feature-completeness-audit

Auditează dacă funcționalitatea implementată e completă și coerentă față de ce promite interfața — nu dacă e corectă (asta e `/frontend-audit`), nu dacă arată bine sau e accesibilă (`/ui-ux-audit`), nu dacă se comportă bine pe ecrane diferite (`/responsive-audit`), ci dacă **lipsește ceva pe care interfața îl presupune sau îl promite**. Nu modifica nimic în afară de raport.

## Ce cauți

1. **Acțiuni asimetrice.** Dacă există o acțiune A→B, verifică dacă există și B→A, sau dacă absența ei e o decizie explicită și documentată (comentariu în cod, README, sau pur și simplu logică care arată clar că B nu are sens aici). Perechi tipice de căutat: upgrade/downgrade, adaugă/șterge, conectează/deconectează, pornește/oprește, invită/elimină, arhivează/restaurează, creează/anulează.
2. **Promisiuni neonorate.** Text, etichete sau ghidaje din interfață care descriu o acțiune posibilă ("îl poți schimba oricând", "poți anula oricând", "revino la plan X") fără niciun element din interfață care chiar o face.
3. **Stări fără cale de ieșire.** Ceva pe care utilizatorul îl poate activa, crea sau alege, dar nu îl poate dezactiva, șterge sau schimba din interfață, deși nu există niciun motiv de business vizibil pentru asta.
4. **CRUD incomplet.** Dacă o entitate are Create și Read din interfață, verifică Update și Delete — și invers. Lista completă nu trebuie să fie simetrică peste tot (unele lucruri chiar nu se șterg, de exemplu), dar fiecare asimetrie trebuie să fie o alegere, nu un gol.

Nu e un audit de "ce funcționalități noi ar trebui să aibă produsul" — nu inventezi cerințe. E despre lucruri pe care **interfața deja le sugerează** (prin text, prin simetria altor acțiuni, sau prin convenția CRUD) dar codul nu le livrează.

## Pași

1. Citește `docs/audit/start/project-analysis.md` dacă există, ca să știi ce e deja declarat ca incomplet sau ca decizie de produs asumată — nu raporta din nou ce e deja documentat acolo ca atare.
2. Listează paginile/ecranele din cod (rutele existente).
3. Pentru fiecare pagină: listează fiecare acțiune vizibilă (buton, link, switch, formular) și fiecare propoziție care descrie o capacitate a utilizatorului. Pentru fiecare, verifică în codul propriu-zis — nu presupune din denumire — dacă există o cale completă (element de UI + stare/logică din spate) sau doar jumătate.
4. Înainte să raportezi o lipsă, caută explicit în componentele shared/reutilizate (ex. un buton de acțiune inversă ar putea fi într-un meniu, un sheet, sau o altă pagină decât cea unde ai văzut acțiunea directă) — nu raporta un fals pozitiv pentru că n-ai căutat suficient.
5. Pentru fiecare gol confirmat, scrie o propunere concretă, la fel de detaliată ca un `Recomandare` din celelalte audituri: ce componentă, ce acțiune nouă, unde anume în pagină, ce ar afișa sau ar întreba. Dacă rezolvarea depinde de o decizie de produs reală (ex. ce se întâmplă cu datele în curs la o acțiune inversă), nu alege tu — dă 2-3 variante concrete și marchează explicit „Decizie de produs".

## Reguli

- Nu modifici niciun fișier al proiectului. Singurul fișier scris e raportul.
- Fiecare gol trebuie dovedit cu fișier:linie — fie unde există acțiunea A dar nu B, fie unde apare exact textul care promite ceva neimplementat.
- Nu presupui că ceva lipsește doar pentru că nu există într-o singură pagină — verifică toate locurile relevante înainte să raportezi.
- O propunere nu e o implementare. Dacă soluția e evident mecanică (ex. un buton simetric cu unul care există deja, aceeași componentă, acțiune inversă), propune-o direct, fără variante. Dacă nu e mecanică, dă variante și marchează decizia de produs.
- Nu raporta ca gol o acțiune care lipsește intenționat și vizibil documentat (comentariu, README, sau un raport anterior care o notează explicit ca asumată).

## Raportul

Scrie raportul în `docs/audit/frontend/feature-completeness-audit.md` (creează folderul dacă nu există, sau echivalentul potrivit domeniului dacă golul e în alt bloc decât frontend — de exemplu `docs/audit/backend/` pentru o lipsă de endpoint). Primele linii, exact în acest format:

```
STATUS: PASS | FAIL | INCOMPLET
Commit: <rezultatul `git rev-parse --short HEAD`; fără Git, rândul dat de `node ~/.claude/skills/production-audit/scripts/amprenta.mjs`>
Data: <data de azi>
Probleme deschise: Blocker N | Critical N | High N | Medium N | Low N
Dovezi: <ce pagini/componente ai verificat, pe scurt>
```

Apoi fiecare gol, cu: ID, severitate, fișier:linie, ce există (acțiunea A și/sau textul care promite), ce lipsește, cum se reproduce (pașii prin care un utilizator ajunge să aibă nevoie de B și nu o găsește), propunerea concretă (sau variantele, dacă e decizie de produs).

Reguli pentru STATUS:
- `PASS` doar dacă Blocker, Critical și High sunt 0 **și** toate paginile din aplicație au fost verificate.
- `INCOMPLET` dacă nu ai putut enumera toate paginile sau accesa codul relevant. Spune ce a lipsit.
- `FAIL` în orice alt caz — inclusiv atunci când singurele goluri rămase sunt „Decizie de produs": nu sunt rezolvate până nu alegi tu o variantă, deci nu sunt un PASS.
- Nu scrie PASS fără dovezi reale (fișier:linie pentru fiecare pereche de acțiuni verificată).

## Severități

- **Blocker**: nu se aplică de obicei acestui audit (asta e pentru aplicația care nu pornește).
- **Critical**: o funcționalitate principală pe care interfața o promite explicit e complet inaccesibilă, fără nicio ocolire (ex. "anulează oricând" dar nu există niciun buton de anulare nicăieri în aplicație).
- **High**: o acțiune simetrică lipsă cu impact real asupra utilizatorului (bani, date, acces) — ex. upgrade există, downgrade nu.
- **Medium**: o asimetrie minoră, cu ocolire posibilă (ex. prin suport/contact), sau o promisiune parțial onorată.
- **Low**: cosmetic — text care sună a promisiune dar nu cere neapărat o acțiune (poate fi doar reformulat).

Scrie raportul în limba română.
