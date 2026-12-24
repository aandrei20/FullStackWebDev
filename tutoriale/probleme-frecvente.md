# Probleme frecvente

Caută mesajul tău cu Ctrl + F. Dacă nu e aici, copiază mesajul **întreg** în Claude Code și scrie ce făceai când a apărut.

## Instalare

| Mesaj | Cauză | Rezolvare |
|---|---|---|
| „nu este recunoscut”, „command not found” | terminalul nu știe încă de program | închizi terminalul și îl deschizi din nou |
| „rularea scripturilor este dezactivată”, `npm.ps1 cannot be loaded` | protecție Windows | [instalare Windows, pasul 2](instalare-windows.md#2-dă-voie-scripturilor-tale) |
| `claude` nu este recunoscut, deși s-a instalat | folderul lui nu e în PATH | [instalare Windows](instalare-windows.md#7-verificare), „Windows nu găsește Claude Code” |
| `Lipsește git` sau `Lipsește node` | programul nu e instalat | rulezi comanda afișată sub mesaj, apoi terminal nou |
| `EROARE <autor/repo>` la descărcare | internet sau GitHub indisponibil | rulezi din nou; ce e instalat nu se reia |
| `Neatinse, exista deja un skill cu același nume` | ai deja un skill cu numele ăsta | normal: nu îl suprascriem. Dacă îl vrei pe al nostru, redenumești folderul tău |
| `Filename too long` pe Windows | cale prea lungă | muți `FullStackWebDev` mai aproape de rădăcină, de exemplu în `C:\dev` |

## Skilluri

| Problemă | Rezolvare |
|---|---|
| scriu `/` și nu văd skillurile | închizi Claude Code cu `/exit` și îl pornești din nou; apoi `node scripts/stack.mjs verifica` |
| Claude spune că nu poate porni singur `/frontend-fix` sau alt skill | normal: `/pentest`, `/refactor`, `/frontend-fix`, `/security-fix`, `/project-analysis`, `/run-block` și `/actualizeaza-stack` pornesc doar scrise de tine |
| `/site` îmi cere să scriu `/backend-design`, `/write-tests` sau `/documentation` | ai o versiune veche; [actualizezi skillurile](actualizare.md#2-skillurile-la-versiunea-publicată-aici) |
| `/site` s-a oprit după designul de backend | normal: așteaptă aprobarea ta. Răspunzi `da, îl aprob` sau spui ce schimbi |
| am lipit un text cu `/site` și nu a pornit | normal: scrii `/site` de mână, apoi lipești restul după el |
| vreau să lucreze fără să mă întrebe | îi ceri explicit [modul nesupravegheat](../GHID.md#fără-întrebări-modul-nesupravegheat); la plăți, ștergeri, publicare și teste de atac te întreabă și atunci |
| Claude nu folosește skill-ul potrivit | îl ceri pe nume: „folosește `/better-layout`” |
| un skill cere alt skill, care lipsește | e probabil opțional: `node scripts/stack.mjs instaleaza --doar nume` |
| `Unknown command` | nume scris greșit; `node scripts/stack.mjs lista` |
| conversația a devenit lentă sau confuză | `/clear`, apoi `/site continuă` |

## Proiect

| Mesaj | Cauză | Rezolvare |
|---|---|---|
| `package.json` nu există | nu ești în folderul site-ului | `cd` în folderul potrivit; `ls` îți arată ce conține |
| `contains files that could conflict` la crearea proiectului | folderul are deja fișiere | „mută temporar fișierele în docs și reia crearea proiectului” |
| `Port 3000 is in use` | alt site pornit | folosești adresa nouă afișată sau oprești celălalt terminal cu Ctrl + C |
| `Module not found` | pachet lipsă | `npm install`, apoi pornești din nou |
| `ERESOLVE` la `npm install` | două pachete cer versiuni diferite | dai mesajul lui Claude. **Nu** folosi `--force` fără să știi de ce |
| `EPERM` sau `EBUSY` pe Windows | un program ține fișierul deschis | oprești `npm run dev`, închizi editorul; scoți proiectul din OneDrive |
| variabila din `.env.local` nu se vede | se citește doar la pornire | oprești și repornești `npm run dev` |
| `Hydration failed` | serverul și browserul afișează altceva | dai mesajul lui Claude; de obicei o dată sau o valoare la întâmplare |

**Proiecte în OneDrive, iCloud sau Dropbox:** sincronizarea a mii de fișiere mici strică instalarea. Ține proiectele într-un folder nesincronizat, de exemplu `C:\dev` sau `~/proiecte`.

## Git și GitHub

| Mesaj | Rezolvare |
|---|---|
| `Please tell me who you are` | [Ghidul, pasul 8](../GHID.md#pasul-8-salvezi-codul-pe-github), cele două comenzi `git config` |
| `Authentication failed` | `gh auth login`, apoi `gh auth setup-git` |
| `rejected (fetch first)` | pe GitHub e ceva ce nu ai local: „adu modificările și explică-mi diferențele”. **Nu** folosi `--force` |
| `CONFLICT` | „arată-mi ambele variante și întreabă-mă pe care o păstrăm” |
| am urcat din greșeală `.env.local` | **schimbi imediat cheile** la furnizori, apoi `/secrets-audit` |

## Audituri

| Situație | Ce înseamnă |
|---|---|
| `STATUS: INCOMPLET` | lipsește o unealtă; raportul spune care și cum o pui |
| `STATUS: FAIL` de trei ori la rând | problema e de design, nu de cod; discuți înainte să mai repari |
| raport cu alt `Commit:` | contează doar dacă s-a schimbat cod de atunci; un commit cu documentație nu îl învechește |
| raport cu „fără git, amprenta …” | proiectul nu are Git: raportul e bun cât timp codul are aceeași amprentă. Cu Git ai și istoric, deci merită un `git init` |
| `/run-block` s-a oprit singur | lipsește o permisiune sau aprobarea arhitecturii; citești `docs/audit/run-block-logs/` |

## Costuri

| Întrebare | Răspuns |
|---|---|
| de ce s-a terminat limita Claude? | auditurile și `/run-block` consumă mult; lucrezi pe blocuri și folosești `/clear` |
| de ce am primit factură de la un serviciu? | ai depășit planul gratuit; pui alertă și plafon în contul lui |

## Când ceri ajutor

Dai patru lucruri: ce ai vrut, ce comandă ai scris, mesajul întreg, ce s-a schimbat de când mergea. **Ascunzi cheile** înainte să copiezi.
