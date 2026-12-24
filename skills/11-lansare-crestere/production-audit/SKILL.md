---
name: production-audit
description: "Verdict final înainte de lansare: reverifică build, teste, scanări, Lighthouse și toate rapoartele. Nu modifică codul."
---

# /production-audit

 Validarea finală. Nu modifica nimic în afară de raport. Nu te baza pe rapoartele anterioare ca dovadă: **reverifică**.

 ## Pași
 1. **Rapoartele** din `docs/audit/`:
    - Stabilești ce blocuri se aplică. Un bloc sărit cu motiv în `docs/site.md` (de exemplu backend, la un site fără formulare și conturi) **nu** e o constatare. Verifici în cod că motivul e adevărat.
    - La blocurile care se aplică, un raport lipsă, `FAIL` sau `INCOMPLET` este High.
    - Vechimea: un raport e depășit doar dacă s-a schimbat cod după el: `git diff --name-only <Commit> -- . ":(exclude)docs" ":(exclude)*.md"` arată fișiere sau `git status --short` arată fișiere noi, necomise. Un raport cu un commit care nu mai există e depășit, pentru că nu ai cu ce compara. Commiturile care ating doar documentația nu contează.
    - **Fără Git:** rulezi `node ~/.claude/skills/production-audit/scripts/amprenta.mjs` din folderul proiectului. Un raport e la zi doar dacă are aceeași amprentă; orice diferență, sau „fără git” fără amprentă, înseamnă raport depășit. Citești și lista „Sărite”: dacă lipsește de acolo cod al aplicației, spui asta în raport. Fără Git nu există istoric, deci nici cale de întoarcere: treci asta ca Medium la „Operare” și recomanzi `git init`.
    - La un raport depășit, rulezi din nou auditul acela acum (cele care nu modifică nimic pot porni de aici) sau, dacă fișierele schimbate țin de ele: pe `/pentest` îmi ceri mereu să îl pornesc eu; pe `/write-tests`, `/e2e-testing` și `/bug-hunt` le pornești tu când auditul rulează din `/site`, altfel îmi ceri să le pornesc eu. Rămâne High doar ce nu a fost reverificat.
 2. **Reverificare proaspătă**, pe codul curent:
    - instalare curată din lockfile (`npm ci` sau echivalent), build de producție, lint, verificare de tipuri;
    - toate testele, inclusiv e2e;
    - `npm audit --omit=dev` (sau echivalent) și `osv-scanner scan source -r .`;
    - `betterleaks git . --validate=false --analyze=false --redact --silent`, pe tot istoricul (fără Git: comanda pentru folder din `security-audit`);
    - Lighthouse pe build-ul de producție, pe paginile principale, cu 5 rulări și mediana, ca în `performance-audit`.
 3. **Aprobări lipsă**: dacă `docs/backend/design.md` nu începe cu `APROBAT: da` sau `docs/site.md` are decizii luate în modul nesupravegheat pe care utilizatorul nu le-a confirmat, le enumeri și treci fiecare ca High: publicarea le așteaptă.
 4. **Configurare de producție**: fără moduri de depanare activate, fără endpoint-uri de test, CORS restrictiv, HTTPS și HSTS planificate, cookie-uri securizate, variabile de mediu documentate și fără valori implicite nesigure, pagini 404 și 500 proprii, erori fără detalii interne.
 5. **Operare**: logging existent și fără date sensibile; strategie de backup și de restaurare a bazei de date (dacă nu există dovezi că a fost definită și testată, marchează INCOMPLET); plan de migrări și de revenire (rollback); configurația de deployment există și este documentată; monitorizare sau cel puțin alertare pe erori. Cerințe: skill-urile `operare` și `operare-date`.
 6. **Date personale**: dacă aplicația colectează date personale, verifică existența politicii de confidențialitate și a consimțământului pentru cookie-uri unde e cazul. În textele legale nu există marcaje `[DE COMPLETAT]` sau `[DE VERIFICAT]` (skill-ul `legal-ro`). Aceasta e o listă de verificare tehnică, nu consultanță juridică.
 7. Clasifică problemele: Blocker, Critical, High, Medium, Low.

 ## Verdict
 Scrie la început una dintre variantele:
 - `VERDICT: GATA DE PRODUCȚIE`: doar dacă Blocker, Critical și High sunt 0 și toate verificările au rulat cu dovezi;
 - `VERDICT: NU E GATA`: cu lista problemelor care blochează.
 Nu declara aplicația gata dacă există probleme Blocker, Critical sau High nerezolvate. Nu declara nicio verificare trecută fără dovezi.
 Subliniază că un verdict pozitiv înseamnă „verificările rulate n-au găsit nimic" și recomandă 20 de minute de folosire manuală pe telefon și pe desktop înainte de lansare.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/release/production-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
