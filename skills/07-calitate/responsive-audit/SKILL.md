---
name: responsive-audit
description: "Verifică toate paginile la 9 lățimi, cu capturi: overflow, text tăiat, meniuri. Raport cu STATUS. Nu modifică codul."
---

# /responsive-audit

 Testează comportamentul responsive. Nu modifica nimic în afară de raport.

 ## Pași
 1. Pornește aplicația. Listează paginile din cod.
 2. Pentru fiecare pagină, cu Playwright, la lățimile **320, 375, 390, 430, 768, 1024, 1280, 1440 și 1920 px** (înălțime potrivită, de exemplu 800):
    - dacă `document.documentElement.scrollWidth` este mai mare decât `window.innerWidth`, există overflow orizontal: Medium sau mai grav; găsește elementul vinovat;
    - text tăiat sau suprapus, butoane și link-uri inaccesibile sau acoperite;
    - meniul mobile se deschide, se închide și toate link-urile lui merg;
    - imagini și video deformate sau care ies din container;
    - blocaje de scroll, scroll dublu, elemente `position: fixed` care acoperă conținut;
    - formularele sunt utilizabile (câmpuri vizibile, tastatura de pe telefon nu ascunde butonul de trimitere, unde se poate verifica).
 3. Salvează capturi doar pentru problemele găsite, în `docs/audit/frontend/screenshots/`, cu nume `pagina-latime.png`, și referă-le în raport.
 4. Testează și **fiecare breakpoint al proiectului și valoarea lui minus 1 px** (în Tailwind implicit: 639/640, 767/768, 1023/1024, 1279/1280, 1535/1536), pentru că acolo se rupe layoutul.
 5. Orientarea peisaj pe un telefon: **844×390**. Barele fixe nu au voie să ocupe mai mult de o treime din înălțime.
 6. Zoom 200% la 1280 px și reflow la 320 px (WCAG 1.4.10): fără derulare în două direcții.
 7. Emularea nu e un telefon real: scrie în raport ce rămâne de încercat pe iPhone și Android.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.
 - Singurele fișiere scrise sunt raportul și capturile din `docs/audit/frontend/screenshots/`.

 ## Raportul
Scrie raportul în `docs/audit/frontend/responsive-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
