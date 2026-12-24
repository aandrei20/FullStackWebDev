---
name: backend-design
description: "Proiectează arhitectura backend și schema bazei de date pornind de la frontend, fără cod. Se oprește și așteaptă aprobarea mea înainte de implementare."
disable-model-invocation: true
---

# /backend-design

Proiectează backend-ul și baza de date. **Nu scrie cod și nu modifica niciun fișier al proiectului.** Singurul fișier scris este documentul de design.

## Pași
1. Citește `docs/audit/start/project-analysis.md` dacă există și analizează frontend-ul: ce date afișează, ce formulare trimit, ce acțiuni are utilizatorul. De aici derivi cerințele.
2. **Stack**: respectă tehnologiile existente. Dacă proiectul nu are backend și stack-ul nu e dictat, propune un singur stack, cu justificare în 2-3 rânduri; nu oferi variante. Punct de pornire: tabelul din skill-ul `planificare`.
3. Descrie:
   - structura proiectului și modulele backend (tiparele din `backend-nextjs`);
   - **modelul de date** (reguli: `design-postgres-tables`): tabele, coloane și tipuri, primary keys, foreign keys, indexuri (și de ce), constrângeri, reguli de integritate, normalizare;
   - **API** (reguli: `api-and-interface-design`): tabel cu metodă, cale, autentificare necesară, rol necesar, validarea cererii, forma răspunsului, erori; ce componentă frontend îl folosește;
   - autentificare (înregistrare, login, logout, resetare parolă, verificare e-mail, sesiuni) și autorizare (roluri, proprietatea resurselor);
   - validarea datelor, formatul uniform al erorilor, logging (fără date sensibile), rate limiting;
   - variabile de mediu necesare (doar nume), strategia de migrări, strategia de backup;
   - măsuri de securitate și protecția datelor personale;
   - integrarea cu frontend-ul (ce trebuie schimbat acolo, dacă ceva).
4. Listează riscurile și întrebările deschise care cer decizia mea.

## Ieșire
Scrie documentul în `docs/backend/design.md`. Prima linie: `APROBAT: nu`.
La final spune-mi clar că aștept aprobarea și că nu am implementat nimic. Nu continua cu implementarea.
