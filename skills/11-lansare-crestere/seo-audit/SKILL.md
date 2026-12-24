---
name: seo-audit
description: "Audit SEO tehnic cu dovezi: meta, sitemap, robots, date structurate, indexare. Raport cu STATUS. Nu modifică codul."
---

# /seo-audit

 Auditează SEO-ul tehnic. Nu modifica nimic în afară de raport.

 ## Pași
 1. Pornește aplicația în modul producție și preia HTML-ul real al paginilor publice (`curl` sau Playwright). Verifică ce primește un crawler, nu doar ce arată browserul după rulare JavaScript.
 2. Pentru fiecare pagină publică verifică:
    - `<title>` prezent și unic, cu lungime rezonabilă;
    - meta description prezent și unic;
    - un singur `<h1>`, ierarhie logică a titlurilor;
    - `<link rel="canonical">` corect;
    - `lang` pe `<html>` (și `hreflang` dacă site-ul are mai multe limbi);
    - Open Graph și Twitter Card (titlu, descriere, imagine);
    - date structurate JSON-LD valide, unde au sens;
    - `alt` la imaginile relevante;
    - link-uri interne către pagini existente (fără 404), structura URL-urilor.
 3. La nivel de site: `robots.txt` și `sitemap.xml` existente și corecte; coduri de status și redirecționări (lanțuri, bucle); pagini care nu trebuie indexate (panou de administrare, cont, rezultate de căutare internă) au `noindex` sau sunt blocate; **paginile publice nu au `noindex` din greșeală** (Critical).
 4. Conținut redat doar pe client: dacă o pagină publică nu are conținut în HTML-ul inițial, raportează riscul.
 5. Reparațiile se fac cu skill-urile `seo` și `schema`.
 6. Marchează problemele `[frontend]` sau `[backend]`, pentru fix-ul corespunzător.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.

 ## Raportul
Scrie raportul în `docs/audit/release/seo-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
