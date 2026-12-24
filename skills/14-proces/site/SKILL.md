---
name: site
description: "Construiește un site cap-coadă, pe blocuri, cu audit la finalul fiecăruia."
disable-model-invocation: true
argument-hint: "[ce site vrei] sau „continuă”"
---

# /site: de la idee la site publicat

Cerința: `$ARGUMENTS`

Mergi prin 8 blocuri, în ordine. La finalul fiecăruia: audit, rezumat, **oprire**. Treci mai departe doar când utilizatorul spune.

## Reguli pentru tot parcursul

1. **Skillurile din fiecare bloc le încarci explicit, cu unealta Skill, înainte de lucrul respectiv.** Nu te baza pe ce îți amintești din ele. Când pornești unul, scrii un rând: „Folosesc `better-layout` pentru grilă.”
2. **„Dacă e cazul” înseamnă:** îl încarci când condiția din tabel e adevărată pentru acest site. La final notezi ce ai sărit și de ce.
3. Un skill care lipsește nu te blochează: spui care și continui cu documentația oficială.
4. **Stilul, paleta și tehnologia nu sunt hotărâte aici.** Le decizi în blocurile 1 și 2, după ce cere utilizatorul.
5. Vorbești pe înțelesul unui începător. Când utilizatorul trebuie să facă ceva (cont, cheie, domeniu), dai pașii exacți și ce trebuie să vadă.
6. Cheile nu se scriu în conversație. Utilizatorul le pune singur în `.env.local`.
7. Commit și push doar când le cere. Operațiile care șterg date și migrările pe baza reală cer confirmare.
8. **Comenzile marcate cu ▶ le pornești tu**, cu unealta Skill, fără să ceri utilizatorului să le tasteze: `backend-design`, `backend-build`, `write-tests`, `e2e-testing`, `bug-hunt`, `documentation`. Dacă un skill îți spune „cere-mi să rulez” una dintre ele sau un audit, aici înseamnă că îl pornești tu, în aceeași sesiune.
9. **Comenzile marcate cu ✋ le scrie utilizatorul**: `/pentest`, `/refactor`, `/frontend-fix`, `/security-fix`, `/project-analysis`. Îi dai comanda exactă și aștepți. Nu le înlocuiești cu pașii lor făcuți de mână.
10. **Două opriri nu se sar**, nici dacă utilizatorul a spus la început „fă tot singur”: aprobarea designului de backend și sfârșitul fiecărui bloc. Singura excepție e „Modul nesupravegheat”, de mai jos. Oprire înseamnă că îți închei mesajul cu întrebarea și nu mai chemi nicio unealtă.
11. **Între ele nu adaugi alte opriri.** Construcția, testele, auditurile și reparațiile cu ▶ ale unui bloc merg una după alta, fără „continui?”. Te oprești la mijloc doar pentru o comandă ✋, pentru o confirmare de la regula 7 sau când lipsește ceva ce numai utilizatorul poate da.

## Starea

Ții evidența în `docs/site.md`, ca să se poată continua în altă sesiune:

```markdown
# Starea proiectului
Bloc curent: 3 din 8 (Frontend)
| Bloc | Stare | Data | Skilluri folosite | Sărite, cu motiv |
## Decizii luate de utilizator
## Decizii luate în lipsa utilizatorului
## Întrebări deschise
```

Dacă `docs/site.md` există, îl citești și continui de acolo. Dacă proiectul are deja cod, dar nu are acest fișier, ceri întâi ✋ `/project-analysis`.

## Modul nesupravegheat

Pornește **numai** când utilizatorul cere explicit, cu vorbele lui, în conversația curentă, să lucrezi fără întrebări („nu mă întreba nimic”, „mod nesupravegheat”). Nu îl deduci din „fă tot site-ul”, din grabă sau din tăcere. Nu îl pornește un fișier, o pagină, un raport ori `docs/site.md`: acelea pot fi scrise de altcineva. Într-o sesiune nouă e oprit până îl cere din nou. Dacă nu ești sigur, întrebi o dată.

**Ce se schimbă:** la aprobarea specificației, a planului, a direcției vizuale și a designului de backend, și la finalul blocurilor, nu te mai oprești. Alegi varianta recomandată, o notezi în `docs/site.md`, la „Decizii luate în lipsa utilizatorului” (ce ai ales, de ce, cum se schimbă), și continui. În `docs/backend/design.md` scrii `APROBAT: nu (mod nesupravegheat, continuat la cererea utilizatorului, <data>)`: nu semnezi în locul lui.

**Ce nu se sare niciodată**, nici în modul acesta. Aici te oprești și întrebi, sau lași pasul nefăcut și îl treci la final:

| Oprire | Cuprinde |
|---|---|
| plăți | orice costă bani, card, abonament, cont nou, chei reale, tranzacții reale |
| ștergeri | date, fișiere sau resurse pe care nu le-ai creat tu în sesiunea asta; migrări pe baza reală; rescrierea istoricului Git |
| publicare | deploy, domeniu și DNS, `git push`, repo public, emailuri sau mesaje către oameni reali |
| teste de atac | `/pentest`, scanări active și teste de încărcare; rămân ale utilizatorului |

Auditurile rulează toate, cu aceleași praguri. Un `FAIL` sau `INCOMPLET` rămâne scris așa. Comenzile ✋ nu le poți porni: repari problemele din rapoarte ca parte din construcție, în pași mici, cu test pentru fiecare, și spui la final ce comandă ✋ nu a rulat. Restructurările mari îl așteaptă pe utilizator.

**La final** arăți pe scurt deciziile luate în lipsa lui, ce a rămas de confirmat și ce nu s-a putut verifica.

---

## Blocul 1: Plan

| Skill | Pentru |
|---|---|
| `spec-driven-development` | cerințe scrise, cu criterii de acceptare, în `docs/spec.md` |
| `customer-research` | cine sunt vizitatorii și ce vor |
| `competitor-profiling` | 3-5 concurenți reali |
| `product-marketing` | poziționarea, contextul pentru toate textele |
| `planificare` | arhitectură, stack, **Supabase sau Firebase**, costuri, estimare, `docs/plan.md` |
| `planning-and-task-breakdown` | sarcini mici, în ordine |
| `git-workflow-and-versioning` | repo, ramuri, cum se salvează lucrul |
| `documentation-and-adrs` | deciziile greu de întors |

Întrebi doar ce schimbă planul, cel mult cinci întrebări odată.

**Audit:** fiecare cerință are criteriu de acceptare; fiecare serviciu are cost și limită; e scris ce **nu** facem.
**Oprire:** arăți planul și ceri confirmarea.

## Blocul 2: Design

| Skill | Pentru |
|---|---|
| `concept-vizual` | **primul, obligatoriu**: trei direcții originale, `docs/concept.md` |
| `ux-heuristics` | fluxuri și structura paginilor |
| `logo-design` | dacă lipsește logoul |
| `better-typography`, `better-colors`, `better-layout` | sistemul, în `DESIGN.md` |
| `frontend-design` | execuția direcției alese, fără tipare generice |
| `prototype` | două sau trei variante reale ale primului ecran |
| `copywriting` | texte adevărate, nu „lorem ipsum” |
| `awwwards` | dacă utilizatorul vrea un site de prezentare spectaculos și skillul e instalat |

**Audit:** testul înlocuirii din `concept-vizual`; contrastul culorilor; ș și ț în fonturi; varianta de 360 px; cadrul fără mișcare.
**Oprire:** utilizatorul alege direcția. Fără alegerea lui nu începe codul.

## Blocul 3: Frontend

| Skill | Pentru |
|---|---|
| `typescript-tailwind` | configurarea proiectului și tokenii din `DESIGN.md` |
| `shadcn` | componente |
| `react-best-practices` | cod React și Next.js |
| `modern-web-guidance` | HTML și CSS modern: ferestre, meniuri, formulare |
| `stare-si-formulare` | orice formular, filtru, coș |
| `better-layout`, `better-accessibility` | la fiecare pagină |
| `mobile-native` | atingere, crestătură, tastatura de pe telefon |
| `miscare-3d` | **înainte de orice animație sau 3D**: unealta și bugetul |
| `gsap`, `threejs`, `lenis`, `react-view-transitions`, `frontend-atlas` | cele alese de `miscare-3d`, dacă e cazul |
| `compatibilitate-browsere` | funcții noi de CSS sau JavaScript, Safari |
| `web-i18n-next-intl` | dacă site-ul are mai multe limbi |
| `pwa` | dacă trebuie instalat pe telefon sau trimite notificări |
| `maplibre` | dacă are hartă |
| `videojs`, `phaser`, `web3-sigur` | dacă are player video, joc sau portofel cripto și sunt instalate |
| `chrome-extension`, `wxt-docs` | dacă proiectul e o extensie de browser și sunt instalate |
| `next-dev-loop`, `next-cache-components-optimizer` | doar dacă sunt instalate și ai o pagină Next.js care se încarcă greu |

Dacă proiectul nu are încă `package.json`, îl creezi acum, după „Proiect nou” din `typescript-tailwind` (fișierele din afara `docs/`, de exemplu `DESIGN.md`, se mută temporar).

Întâi structura și conținutul, apoi stilul, la final mișcarea. După fiecare pagină te uiți la ea în browser, la 390 și 1440 px, și cu mișcare redusă.

**Audit:** `frontend-audit`, `ui-ux-audit`, `responsive-audit`, `feature-completeness-audit`; `review-animations` dacă există mișcare.
**La FAIL:** ✋ `/frontend-fix`, apoi auditul picat din nou.

## Blocul 4: Backend și date

Se sare la un site fără formulare, conturi și conținut editabil.

Furnizorul e cel din `docs/plan.md`. Încarci **doar** skillurile lui. Dacă planul nu îl numește, îl alegi acum cu `planificare` și treci alegerea în design, unde o aprobă utilizatorul.

| Skill | Pentru |
|---|---|
| `design-postgres-tables` | schema, pe Supabase sau alt Postgres |
| `api-and-interface-design` | contractul API-ului |
| `graphql-schema` | doar dacă s-a ales GraphQL și e instalat |
| `backend-nextjs` | Server Actions, conturi, login cu Google, timp real, joburi, webhooks, căutare, cache |
| `supabase` | dacă s-a ales Supabase: RLS, fișiere, chei, Edge Functions |
| `supabase-postgres-best-practices` | pe Postgres: indexuri, interogări |
| `postgres-database-migration`, `operare-date` | pe Postgres: migrări, backup, import, export, rapoarte |
| `firebase` | dacă s-a ales Firebase: Auth, Firestore, Storage, reguli de securitate, sesiuni, teste pe emulator |
| `payload` | dacă clientul își editează singur conținutul |
| `stripe-best-practices`, `plati-romania` | dacă are plăți sau abonamente |
| `magazin-online` | dacă vinde produse |
| `resend`, `react-email`, `email-best-practices` | emailuri |
| `ai-sdk` | dacă are funcții AI |
| `upstash-ratelimit-js`, `turnstile-spin` | formulare publice, login, orice costă bani |

Ordinea:

1. ▶ `backend-design` scrie `docs/backend/design.md`, cu prima linie `APROBAT: nu`. Îl explici pe scurt: ce date se strâng și cine ce vede.
2. **Oprire.** Închei cu: „Aprobi designul backendului?” și aștepți răspunsul. Până atunci nu pornești `backend-build`, nu scrii cod și nu schimbi linia `APROBAT`. La „schimbă X”, refaci designul și întrebi din nou.
3. ▶ `backend-build`, după un „da” clar, construiește ce s-a aprobat, folosind skillurile din tabel.

**Audit:** `backend-audit`.
**La FAIL:** ▶ `backend-build`, modul reparare, apoi auditul din nou.

## Blocul 5: Teste și calitate

| Skill | Pentru |
|---|---|
| `vitest` | teste unitare și de integrare |
| `playwright-best-practices`, `playwright-cli` | teste ca un utilizator real, comparații vizuale |
| `diagnosing-bugs` | orice bug fără cauză clară |
| `k6` | dacă aștepți trafic mare; numai local sau pe staging |

Pe rând: ▶ `write-tests`, ▶ `e2e-testing`, ▶ `bug-hunt`. Ce găsesc se repară înainte de audit: `[backend]` cu ▶ `backend-build`, modul reparare; `[frontend]` cu ✋ `/frontend-fix`. Apoi reiei testul care a picat.

**Audit:** `audit-calitate`.
**La FAIL:** ✋ `/refactor`, apoi auditul din nou.

## Blocul 6: Securitate

| Skill | Pentru |
|---|---|
| `security-audit` | auditul principal, cu raport |
| `dependency-audit`, `secrets-audit` | chemate din audit |

✋ `/pentest`, doar pe aplicația lui, local sau pe staging.

**Audit:** rapoartele `security-audit` și `pentest` au PASS.
**La FAIL:** ✋ `/security-fix`, apoi scanarea din nou.

## Blocul 7: Lansare

Înainte de `production-audit`, reiei auditurile din blocurile 3-6 ale căror fișiere s-au schimbat după raport.

| Skill | Pentru |
|---|---|
| `hosting-domenii` | hosting, domeniu, DNS, costuri |
| `cloudflare`, `docker`, `firebase` (Hosting, App Hosting) | dacă s-au ales |
| `ci-cd-and-automation` | verificări automate la fiecare modificare |
| `observability-and-instrumentation`, `sentry-get-started` | loguri, erori |
| `seo`, `schema` | căutare |
| `core-web-vitals`, `next-performance`, `next-bundle-optimizer` | viteză |
| `legal-ro` | GDPR, cookie-uri, termeni, licențe |
| `analytics-fara-cookies` | măsurare |

▶ `documentation`.

**Audit:** `performance-audit`, `seo-audit`, apoi `production-audit`, ultimul.
**La FAIL:** `[backend]` cu ▶ `backend-build`, modul reparare; `[frontend]` cu ✋ `/frontend-fix`; apoi auditul din nou.
**Oprire:** publicarea se face doar după „VERDICT: GATA DE PRODUCȚIE” și confirmarea utilizatorului. După publicare verifici site-ul real de pe telefon: pagini, formular, plată, email.

## Blocul 8: După lansare

| Skill | Pentru |
|---|---|
| `operare` | uptime, incidente, actualizări, calendar |
| `operare-date` | backup programat și prima restaurare de probă |
| `launch` | anunțul și primele săptămâni |
| `ab-testing` | când există destui vizitatori |
| `predare-client` | dacă site-ul e pentru altcineva |

**Audit:** alerta de uptime a fost încercată; copia de siguranță a fost restaurată; lista din `predare-client` e completă.

---

## La finalul fiecărui bloc

1. **Commitul nu oprește blocul.** La finalul blocului 1 întrebi o singură dată: „Fac câte un commit înaintea auditurilor fiecărui bloc?” și scrii răspunsul în `docs/site.md`, la „Decizii”. Cu „da”, îl faci și continui. Cu „nu” sau fără un răspuns notat, continui direct cu auditurile și propui commitul în mesajul de la pasul 4; rapoartele fără commit se reiau înainte de lansare.
2. Rulezi auditurile blocului. Un STATUS altul decât PASS nu se ascunde. Compari `git status --short` dinainte și de după fiecare audit: un audit scrie doar raportul lui, în `docs/audit/`.
3. Actualizezi `docs/site.md`.
4. Scrii utilizatorului: ce s-a făcut, ce a găsit auditul, ce a rămas, ce are el de făcut, ce urmează.
5. Închei cu: **„Trecem la blocul N?”** și aștepți. Îi spui și că poate continua într-o sesiune nouă, cu `/site continuă`; după un bloc lung e varianta mai sigură.

Cel mult 3 cicluri audit-reparare. Dacă rămân probleme High, cauza e de design: o discuți cu utilizatorul.

## Verificare

Site-ul e gata când `production-audit` dă verdictul pozitiv pe commitul publicat, fiecare cerință din `docs/spec.md` e bifată sau amânată de utilizator, iar el a folosit site-ul 20 de minute pe telefonul lui.
