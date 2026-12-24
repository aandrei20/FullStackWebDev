---
name: performance-audit
description: "Audit de performanță pe build de producție: Lighthouse, Core Web Vitals, bundle, API, DB. Raport cu STATUS. Nu modifică codul."
---

# /performance-audit

 Măsoară performanța. Nu modifica nimic în afară de raport.

 ## Pași
 1. Construiește și pornește aplicația în modul **producție** (nu serverul de dezvoltare), apoi rulează Lighthouse (`npx lighthouse <URL> --output=json --output-path=<fișier>`), pe profilul mobil (implicit) și cu `--preset=desktop`, pe paginile principale. **Câte 5 rulări pentru fiecare pagină și profil, una după alta**, fără alt program greu pornit: aceeași pagină poate primi 80 la o rulare și 100 la alta. Dacă Lighthouse sau Chrome lipsesc, STATUS este INCOMPLET.
 2. Notează, pentru fiecare metrică, **mediana și intervalul** (cea mai bună și cea mai slabă rulare), niciodată doar cea mai bună: LCP, CLS, TBT (în laborator, în locul INP), FCP, Speed Index. Praguri „bune" pentru Core Web Vitals: LCP până la 2,5 s, INP până la 200 ms, CLS până la 0,1. O mediană în zona „slabă" este High; în „necesită îmbunătățiri" este Medium. Dacă mediana e bună, dar cel puțin 2 din 5 rulări sunt în zona „slabă", problema e Medium, „rezultat instabil", și îi cauți cauza: mediana nu o ascunde.
 3. **Bundle**: dimensiunea JavaScript și CSS încărcate, pachete mari, cod încărcat pe pagini care nu îl folosesc, lipsa împărțirii pe rute.
 4. **Imagini și fonturi**: formate moderne, dimensiuni potrivite, `width`/`height` setate, încărcare leneșă sub pliu, fonturi cu `font-display`, fonturi nefolosite.
 5. **Caching și rețea**: headere de cache pentru resurse statice, compresie, cereri redundante, cereri în cascadă.
 6. **API**: măsoară timpii de răspuns ai endpoint-urilor (de exemplu cu `curl -w`), pe date de test realiste.
 7. **Baza de date**: interogări lente, N+1, indexuri lipsă (folosește planul de execuție al bazei de date unde se poate).
 8. Marchează fiecare problemă `[frontend]` sau `[backend]`, ca să fie reparată de `/frontend-fix` sau `/backend-build` (mod reparare).
 9. Cauzele și reparațiile: `core-web-vitals`, `next-performance`, `next-bundle-optimizer`, iar pentru animații și 3D bugetul din `miscare-3d`.
 10. Precizează că datele Lighthouse sunt din laborator și pot diferi de experiența utilizatorilor reali.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/release/performance-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
