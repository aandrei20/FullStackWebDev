---
name: security-audit
description: "Audit de securitate pe cod: Semgrep, dependențe, secrete, OWASP, verificarea falsurilor. Raport cu STATUS. Nu modifică codul."
---

# /security-audit

 Audit de securitate pentru frontend, backend, API și configurații. Nu modifica nimic în afară de raport.

 ## Pași (rulează-i pe toți; ce nu poți rula se trece ca INCOMPLET, cu motivul)
 0. **Uneltele, înainte de orice**: `semgrep --version`, `osv-scanner --version`, `betterleaks version`, `npm --version`. Pentru fiecare lipsă îmi dai acum comanda de instalare de mai jos și aștepți răspunsul, nu la mijlocul auditului. Fără instalare: `uvx semgrep …` și `uvx --from betterleaks-cli betterleaks …` (pe Windows, cu `PYTHONUTF8=1`). `osv-scanner` nu are variantă `uvx`. Dacă instalarea nu se poate, continui cu ce există, iar STATUS rămâne INCOMPLET, cu unealta numită.
 1. **Context**: intrările din afară (rute, Server Actions, webhooks, formulare, fișiere), rolurile, datele sensibile, granițele de încredere. O jumătate de pagină, înainte de orice scanare.
 2. **Analiză statică**, cu Semgrep CE: `semgrep scan --config p/nextjs --config p/typescript --config p/owasp-top-ten --metrics=off --json -o .security/out/semgrep.json`. Fără `--metrics=off` se trimit statistici. Instalare: `uv tool install semgrep`.
 3. **Logică**: urmărește manual autorizarea, plățile și stările comenzilor de la intrare până la bază. Scannerele nu găsesc aceste greșeli. Un plugin de scanare e opțional, doar dacă este deja instalat și confirm costul.
 4. **Setări implicite nesigure**: secrete de rezervă (`process.env.X ?? "secret"`), verificări care lasă cererea să treacă la eroare, conturi implicite, moduri de depanare, RLS oprit, spații de fișiere publice.
 5. **Dependențe**: skill-ul `dependency-audit`, cu `npm audit --omit=dev` și `osv-scanner scan source -r .` (instalare: `winget install Google.OSVScanner` sau `brew install osv-scanner`). Nu actualiza nimic.
 6. **Secrete**: skill-ul `secrets-audit`. Comanda sigură, pe tot istoricul: `betterleaks git . --validate=false --analyze=false --redact --silent -o .security/out/betterleaks.json`. Fără Git, sau pentru fișierele necomise: `betterleaks fs . --validate=false --analyze=false --redact --silent -o .security/out/betterleaks-folder.json` (în versiunea 1: `betterleaks dir .`). Scanarea unui folder **nu ține loc** de istoric: dacă proiectul are Git, le rulezi pe amândouă. **Nu folosi `-v`, `-a` sau `revoke`:** în Betterleaks 2 trimit secretele găsite la furnizori. Caută și fișiere `.env` urmărite de Git, și chei în `.next/static`. Nu copia niciodată valorile în raport.
 7. **Verificare manuală** conform OWASP Top 10:2025 și OWASP API Security Top 10:2023: control de acces defect, injecții, XSS, CSRF, SSRF, configurări greșite, cookie-uri (`HttpOnly`, `Secure`, `SameSite`), CORS, headere de securitate (CSP, HSTS, X-Content-Type-Options, frame-ancestors), încărcare de fișiere, rate limiting, expunere excesivă de date în API, mass assignment.
 8. **Verifică fiecare constatare** înainte de a o raporta: trasează manual datele de la sursă la punctul vulnerabil. Ce nu se confirmă intră în „De verificat", nu în probleme.
 9. Rezultatele brute stau în `.security/`, în care creezi întâi un fișier `.gitignore` cu un singur rând, `*`: folderul se ignoră singur, fără să modifici proiectul.
 10. Pentru fiecare vulnerabilitate confirmată: severitate și probabilitate, fișier:linie, scenariu de exploatare, impact, soluție recomandată.

 ## Reguli
- Auditul nu modifică niciun fișier al proiectului. Singurul fișier scris este raportul.
- Fiecare problemă trebuie dovedită (comandă, captură de ecran sau fișier:linie). Ce nu poți dovedi intră într-o secțiune separată, „De verificat".
- Nu presupune că ceva funcționează doar pentru că există în cod; rulează-l.
- Nu afișa niciodată valori de secrete (chei, parole, token-uri) în raport; indică doar tipul și locul.
- Dacă o problemă cere o decizie de design sau de produs, marchează-o ca atare; nu o decide singur.
 - Nu presupune că aplicația e sigură pentru că nu s-a găsit nimic; spune ce s-a acoperit și ce nu.

 ## Raportul
Scrie raportul în `docs/audit/security/security-audit.md` (creează folderul dacă nu există). Primele linii, exact în acest format:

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
