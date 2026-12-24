---
name: backend-design
description: "Proiectează arhitectura backend și schema bazei de date pornind de la frontend, fără cod. Așteaptă aprobarea mea. Pornește doar din /site sau la cererea mea."
---

# /backend-design

Proiectează backend-ul și baza de date. **Nu scrie cod și nu modifica niciun fișier al proiectului.** Singurul fișier scris este documentul de design.

## Pași
1. Citește `docs/audit/start/project-analysis.md` dacă există și analizează frontend-ul: ce date afișează, ce formulare trimit, ce acțiuni are utilizatorul. De aici derivi cerințele.
2. **Stack**: respectă tehnologiile existente. Dacă proiectul nu are backend și stack-ul nu e dictat, propune un singur stack, cu justificare în 2-3 rânduri; nu oferi variante. Punct de pornire: `docs/plan.md` și tabelele din skill-ul `planificare`, inclusiv alegerea între Supabase și Firebase.
3. Descrie:
   - structura proiectului și modulele backend (tiparele din `backend-nextjs`);
   - **modelul de date** (reguli: `design-postgres-tables`): tabele, coloane și tipuri, primary keys, foreign keys, indexuri (și de ce), constrângeri, reguli de integritate, normalizare. Pe Firebase: colecții și documente, câmpuri cu tipuri și limite, ce listă citește fiecare ecran, indexuri, plus **regulile de acces** pentru fiecare colecție și folder de fișiere (skill-ul `firebase`);
   - **API** (reguli: `api-and-interface-design`): tabel cu metodă, cale, autentificare necesară, rol necesar, validarea cererii, forma răspunsului, erori; ce componentă frontend îl folosește;
   - autentificare (înregistrare, login, logout, resetare parolă, verificare e-mail, sesiuni) și autorizare (roluri, proprietatea resurselor);
   - validarea datelor, formatul uniform al erorilor, logging (fără date sensibile), rate limiting;
   - variabile de mediu necesare (doar nume), strategia de migrări, strategia de backup;
   - măsuri de securitate și protecția datelor personale;
   - integrarea cu frontend-ul (ce trebuie schimbat acolo, dacă ceva).
4. Listează riscurile și întrebările deschise care cer decizia mea.

## Ieșire
Scrie documentul în `docs/backend/design.md`. Prima linie: `APROBAT: nu`.
La final spune-mi clar că aștept aprobarea și că nu am implementat nimic. Nu continua cu implementarea, nici dacă skill-ul a fost pornit din `/site`. Linia `APROBAT:` o schimbă doar `/backend-build`, după răspunsul meu.

**Excepție:** dacă am cerut explicit, în conversația curentă, să lucrezi fără întrebări, nu aștepți: urmezi „Modul nesupravegheat” din `/site`, iar la întrebările deschise alegi varianta cea mai prudentă și o notezi.
