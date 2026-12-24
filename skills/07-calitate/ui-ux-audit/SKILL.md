---
name: ui-ux-audit
description: "Audit UI/UX cu dovezi: ierarhie, stări, contrast, ținte tactile, axe-core. Raport cu STATUS. Nu modifică codul."
---

# /ui-ux-audit

 Auditează aspectul și utilizabilitatea. Nu modifica nimic în afară de raport.

 ## Pași
 1. Pornește aplicația și fă capturi de ecran (Playwright) la 1440 și la 390 px lățime pentru fiecare pagină importantă, plus o trecere cu `reducedMotion: "reduce"`: conținutul trebuie să rămână complet, iar nimic să nu se miște singur.
 2. **Design**: consistența culorilor, tipografiei (familii, dimensiuni, greutăți), spațierii, alinierii, colțurilor și umbrelor; ierarhia vizuală; claritatea butoanelor și formularelor; aceeași acțiune arată la fel peste tot. Raportează fiecare abatere cu pagina și componenta.
 3. **Experiență**: este clar ce poate face utilizatorul pe fiecare pagină; feedback după acțiuni (succes, eroare, încărcare); stări de încărcare, eroare și gol existente și clare; mesaje de eroare utile; confirmare la acțiuni distructive.
 4. **Accesibilitate (WCAG 2.2 nivel AA)**:
    - rulează axe-core prin `@axe-core/playwright` pe fiecare pagină, cu etichetele `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` (ultima pornește regula `target-size`, oprită implicit); dacă pachetul lipsește, spune-o și marchează INCOMPLET;
    - contrast text/fundal, text alternativ la imagini, etichete de formulare, structura titlurilor (un singur h1, fără salturi), HTML semantic, atribute ARIA corecte;
    - navigare completă doar cu tastatura (Tab, Shift+Tab, Enter, Escape): ordine logică, focus vizibil, fără capcane de focus;
    - dimensiunea țintelor tactile (cel puțin 24x24 px, criteriul 2.5.8 din WCAG 2.2).
 5. Dacă există `DESIGN.md` sau `docs/concept.md`, compară cu ele: abaterile sunt constatări, preferințele tale nu. Criterii mai fine: `better-typography`, `better-colors`, `better-layout`, `better-accessibility`, `ux-heuristics`.
 6. Verificările automate acoperă doar o parte din accesibilitate; spune asta în raport și listează ce rămâne de verificat manual.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/frontend/ui-ux-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
