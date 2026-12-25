# Ghid pentru începători: de la un folder gol la un site publicat

Nu trebuie să știi programare. Trebuie să copiezi comenzi, să citești ce apare și să răspunzi la întrebări. Prima dată rezervă-ți o după-amiază.

## Ce îți trebuie

| Ce | La ce folosește | Cost |
|---|---|---|
| un calculator cu Windows 10/11, macOS 13+ sau Linux și cel puțin 4 GB RAM | | – |
| **Claude Code** | asistentul care scrie codul | abonament Claude plătit (Pro sau mai mare); planul gratuit nu include Claude Code |
| **Node.js** | rulează site-ul pe calculatorul tău | gratuit |
| **Git** | ține istoricul proiectului | gratuit |
| **GitHub CLI** (`gh`) și un cont pe https://github.com | păstrează codul online | gratuit |
| un cont pe https://vercel.com | publică site-ul | gratuit doar pentru proiecte **necomerciale** |
| **Blender** (opțional) | modele 3D și imagini randate, făcute de Claude | gratuit |

## Cum deschizi terminalul

Terminalul e o fereastră în care scrii comenzi. Scrii comanda, apeși **Enter**, aștepți să apară din nou rândul gol.

- **Windows:** tasta Windows, scrii `powershell`, Enter.
- **macOS:** Cmd + Spațiu, scrii `terminal`, Enter.
- **Linux:** Ctrl + Alt + T.

Lipești cu click dreapta (Windows) sau Cmd + V (macOS). O comandă care rulează la nesfârșit se oprește cu **Ctrl + C**.

---

## Pasul 1. Instalezi programele

Urmezi tutorialul pentru sistemul tău, până la „Mai departe”, apoi te întorci aici: [Windows](tutoriale/instalare-windows.md) · [macOS](tutoriale/instalare-macos.md) · [Linux](tutoriale/instalare-linux.md).

**Verifici**, într-un terminal nou:

```
git --version
node --version
claude --version
```

**Ce trebuie să vezi:** trei rânduri cu numere. La `node`, primul număr e 22 sau mai mare.
**Dacă apare „nu este recunoscut” sau „command not found”:** închide terminalul, deschide-l din nou și reîncearcă. Dacă rămâne, tabelul de la „Verificare” din tutorialul tău are rezolvarea.

## Pasul 2. Descarci stackul

```
git clone https://github.com/aandrei20/FullStackWebDev.git
cd FullStackWebDev
```

**Ce face:** copiază acest proiect pe calculatorul tău și intră în folderul lui.
**Ce trebuie să vezi:** `Cloning into 'FullStackWebDev'...`, apoi rândul din terminal arată `FullStackWebDev`.
**Dacă apare „already exists and is not an empty directory”:** l-ai descărcat deja. Scrie doar `cd FullStackWebDev`.

Nu șterge folderul după instalare: îl folosești la actualizări.

## Pasul 3. Instalezi skillurile

Windows:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

macOS și Linux:

```bash
sh install.sh
```

**Ce face:** descarcă skillurile de la autorii lor și le pune în folderul `.claude/skills` al utilizatorului tău. Durează sub câteva minute. Nu atinge skillurile pe care le ai deja.
**Ce trebuie să vezi:** la final, `Instalate: 103 din 103.` și `Gata.`
**Dacă apare `Nimic de făcut.`:** sunt deja instalate.
**Dacă apare „EROARE” la un nume:** de obicei a căzut internetul. Rulează aceeași comandă din nou; ce e instalat nu se reia.

Verifici:

```
node scripts/stack.mjs verifica
```

**Ce trebuie să vezi:** `103 skilluri verificate, 0 probleme`.

## Pasul 4. Faci un folder gol pentru site

Ieși din folderul stackului și creezi altul. Numele: doar litere mici, cifre și cratime.

```
cd ..
mkdir site-ul-meu
cd site-ul-meu
git init
```

**Ce face:** creează folderul site-ului și pornește istoricul Git în el.
**Ce trebuie să vezi:** `Initialized empty Git repository`.
**Dacă `mkdir` spune că există deja:** alege alt nume.

## Pasul 5. Pornești Claude Code

```
claude
```

**Ce face:** pornește asistentul în folderul site-ului.
**Ce trebuie să vezi:** prima dată se deschide browserul ca să te conectezi la contul Claude. Apoi te întreabă dacă ai încredere în folder: alegi da. La final apare un loc unde poți scrie.
**Dacă nu se deschide browserul:** copiază adresa afișată în terminal și deschide-o tu.

Scrii `/` și aștepți o clipă. **Trebuie să vezi** o listă cu `/site`, `/toolkit` și celelalte. Dacă lipsesc, scrie `/exit`, apoi pornește din nou `claude`.

## Pasul 6. Ceri site-ul

```
/site vreau un site de prezentare pentru cafeneaua mea, cu meniu, galerie și formular de contact
```

Descrie-l cu vorbele tale: pentru cine e, ce trebuie să facă omul pe el, ce îți place și ce nu.

**Ce trebuie să vezi:** Claude îți pune câteva întrebări, apoi scrie un plan. La finalul fiecărui bloc întreabă dacă treceți mai departe. Răspunzi `da` sau spui ce vrei schimbat.
**Când îți cere voie să ruleze o comandă:** citește ce scrie. Dacă nu înțelegi, întreabă: „ce face comanda asta și ce poate strica?”

Cele opt blocuri:

| Bloc | Ce primești | Ce hotărăști tu |
|---|---|---|
| 1. Plan | cerințe, buget, ordinea lucrurilor | ce intră și ce nu |
| 2. Design | trei direcții vizuale, apoi una aleasă | direcția |
| 3. Frontend | paginile, pe care le poți deschide | dacă arată cum vrei |
| 4. Backend | formulare, conturi, plăți (dacă trebuie) | ce date strângi; **aprobi designul înainte de cod** |
| 5. Teste | verificări automate | ce reparăm întâi |
| 6. Securitate | raport cu probleme și reparații | – |
| 7. Lansare | site-ul pregătit de publicare | când publici |
| 8. După | copii de siguranță, alerte | cine răspunde |

Claude pornește singur ce ține de fiecare bloc, inclusiv `backend-design`, `backend-build`, `write-tests`, `e2e-testing`, `bug-hunt` și `documentation`. Nu trebuie să le scrii. Se oprește în două feluri de momente:

- **la designul de backend**, cu întrebarea „Aprobi designul backendului?”. Citești ce date se strâng și cine le vede, apoi răspunzi `da, îl aprob` sau spui ce schimbi. Până atunci nu se scrie cod;
- **la finalul fiecărui bloc.**

Câteva comenzi le scrii tu: `/pentest` (atacă aplicația), `/refactor`, `/frontend-fix` și `/security-fix` (schimbă mult cod). Claude îți spune când e rândul lor.

### Fără întrebări: modul nesupravegheat

Dacă vrei să pleci de la calculator, adaugi la cerere: **„lucrează în modul nesupravegheat, fără întrebări”**. Pornește doar cu cuvintele tale și doar pentru conversația curentă.

- **Ce se schimbă:** Claude alege singur varianta recomandată, continuă de la un bloc la altul și notează fiecare decizie în `docs/site.md`, ca să o poți schimba.
- **Ce te întreabă și atunci:** plăți și conturi noi, ștergeri, publicare (inclusiv `git push`) și teste de atac.
- **Ce rămâne la fel:** toate testele și auditurile. Designul de backend rămâne notat `APROBAT: nu` până îl citești, iar publicarea așteaptă confirmarea ta.

`/site` se scrie de mână la începutul mesajului. Dacă lipești un text care conține `/site`, comanda nu pornește: e o protecție, ca un text luat de altundeva să nu poată porni nimic în locul tău.

### Obiecte 3D făcute în Blender (opțional)

Dacă vrei în site un obiect care nu există în poze, Claude îl poate construi în Blender, apoi îl pune în pagină ca model pe care îl învârți sau ca imagine.

1. Instalezi legătura o singură dată: [3D, secțiunea 5](tutoriale/3d.md#5-blender-modele-și-imagini-făcute-de-claude).
2. **Deschizi Blender înainte să ceri ceva.** Se conectează singur.
3. Scrii, de exemplu: `/miscare-3d fă în Blender o sticlă de ulei cu etichetă și pune-o în primul ecran`.

**Ce trebuie să vezi:** obiectul apare treptat în fereastra Blender, apoi în site.
**Dacă apare „Cannot connect to Blender”:** programul e închis sau legătura e oprită. În Blender: Edit → Preferences → Add-ons → MCP → **Start MCP Bridge Server**.

**Dacă ai nevoie de conturi sau de date salvate**, planul alege între **Supabase** și **Firebase** și îți spune de ce. Dacă ai deja cont la unul dintre ele, spune asta de la început.

## Pasul 7. Vezi site-ul pe calculatorul tău

Într-un **al doilea terminal**, în folderul site-ului:

```
npm run dev
```

**Ce face:** pornește site-ul doar pentru tine.
**Ce trebuie să vezi:** `Local: http://localhost:3000`. Deschizi adresa în browser. Cât lucrezi, modificările apar singure.
**Dacă apare „npm.ps1 cannot be loaded” (Windows):** ai sărit [pasul 2 din instalare](tutoriale/instalare-windows.md#2-dă-voie-scripturilor-tale).
**Dacă apare „Missing script” sau „package.json” lipsă:** nu ești în folderul site-ului sau Claude nu a ajuns încă la blocul 3.
**Dacă scrie că portul 3000 e ocupat:** folosește adresa nouă pe care o afișează.

Oprești cu Ctrl + C.

## Pasul 8. Salvezi codul pe GitHub

Prima dată, spui cine ești. Folosește emailul contului de GitHub:

```
git config --global user.name "Numele Tau"
git config --global user.email "adresa@exemplu.ro"
gh auth login
```

La `gh auth login` alegi **GitHub.com**, **HTTPS**, **Yes**, **Login with a web browser**, apoi introduci în browser codul afișat.

Apoi, în Claude Code:

```
fă un commit cu tot ce am lucrat, apoi creează un repo privat pe GitHub și urcă-l
```

**Ce trebuie să vezi:** adresa repo-ului. O deschizi și vezi fișierele. **Nu trebuie** să apară acolo niciun fișier `.env` sau `.env.local`: acelea conțin chei.
**Dacă apare „Permission denied” sau „authentication failed”:** reia `gh auth login`.

## Pasul 9. Publici

1. Intri pe https://vercel.com/new și te conectezi cu GitHub.
2. Alegi repo-ul și apeși **Import**.
3. Dacă site-ul folosește chei, le pui la **Environment Variables**, cu aceleași nume ca în `.env.local`.
4. Apeși **Deploy**.

**Ce trebuie să vezi:** după un minut sau două, o adresă care se termină în `.vercel.app`. O deschizi de pe telefon.
**Dacă scrie „Build failed”:** copiezi ultimele rânduri roșii și le dai lui Claude: „publicarea a eșuat cu mesajul ăsta”.

> **Site de firmă, magazin sau site făcut pe bani?** Planul gratuit Vercel nu permite uz comercial. Alternativele, cu prețuri: [Publicare și domeniu](tutoriale/publicare-si-domeniu.md).

De acum, fiecare modificare urcată pe GitHub în ramura `main` se publică singură.

## Pasul 10. Domeniul tău

Cumperi domeniul pe numele tău sau al firmei, apoi îl legi de site. Pașii: [Publicare și domeniu](tutoriale/publicare-si-domeniu.md).

## Pasul 11. Înainte să dai adresa oamenilor

- [ ] ai trimis tu fiecare formular și a ajuns mesajul;
- [ ] ai folosit site-ul 20 de minute pe telefon;
- [ ] `/production-audit` a dat „GATA DE PRODUCȚIE”;
- [ ] textele legale sunt completate și verificate ([Legal](tutoriale/legal.md));
- [ ] există o copie de siguranță a datelor, dacă ai bază de date ([Mentenanță](tutoriale/mentenanta.md)).

---

## Reguli care te scapă de necazuri

1. **Nu lipi chei sau parole în conversație.** Le pui în `.env.local`, iar Claude îți spune numele lor.
2. **Un lucru odată.** „Schimbă titlul și culoarea butonului” merge mai bine decât zece cereri amestecate.
3. **Salvează des:** „fă un commit”. Dacă ceva se strică, te poți întoarce.
4. **La o eroare, copiază mesajul întreg.** „Nu merge” nu ajută pe nimeni.
5. **Conversație nouă pentru subiect nou:** `/clear`. Starea site-ului rămâne în `docs/site.md`, deci `/site continuă` știe unde ați rămas.
6. **Costuri:** întreabă „cât costă asta pe lună și ce se întâmplă dacă depășesc limita?” înainte de orice serviciu nou.

Altă problemă? [Probleme frecvente](tutoriale/probleme-frecvente.md).

## Mai departe

[Frontend și animații](tutoriale/frontend-si-animatii.md) · [3D](tutoriale/3d.md) · [Backend și bază de date](tutoriale/backend-si-baza-de-date.md) · [Autentificare și plăți](tutoriale/autentificare-si-plati.md) · [Testare](tutoriale/testare.md) · [Securitate](tutoriale/securitate.md) · [SEO și lansare](tutoriale/seo-si-lansare.md) · [Actualizare](tutoriale/actualizare.md) · [Dezinstalare](tutoriale/dezinstalare.md)

---

## Toate skillurile

Sunt în ordinea în care le folosești. Nu trebuie să le ții minte: `/site` le cheamă singur pe cele potrivite. Cele marcate **(opțional)** se instalează doar cu `--cu-optionale`.

<!-- tabel:skilluri -->

### Oricând

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 1 | `/site` | Construiește un site cap-coadă, pe blocuri. Pornește singur skillurile și auditurile și se oprește după fiecare bloc. | Vrei un site de la zero și să fii condus pas cu pas |
| 2 | `/toolkit` | Arată ce rapoarte există, ce stare au și ce comandă urmează. Doar citește. | Nu mai știi unde ai rămas |
| 3 | `/project-analysis` | Analizează un proiect existent: tehnologii, funcții, lipsuri, build și teste. Nu modifică nimic. | Ai deja un proiect și vrei să știi în ce stare e |
| 4 | `/run-block` | Rulează audit, reparare și audit din nou, cel mult 3 cicluri. | Vrei ca un bloc de audituri să meargă singur |

### Blocul 1: Plan

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 5 | `/spec-driven-development` | Scrie specificația și cerințele înainte de cod: obiectiv, criterii de acceptare, limite. Pentru proiect sau funcție nouă. | La începutul oricărui proiect sau al unei funcții noi |
| 6 | `/customer-research` | Cercetare utilizatori: interviuri, recenzii, forumuri, sondaje, persona, limbajul clienților. | Nu ești sigur cine sunt clienții și ce vor |
| 7 | `/competitor-profiling` | Profil de concurent din URL: mesaj, ofertă, prețuri, puncte slabe. Doar surse publice gratuite. | Vrei să știi ce fac concurenții |
| 8 | `/product-marketing` | Fișier de context: public, ofertă, poziționare, ton. Îl citesc copywriting, launch, seo. | Înainte de primele texte |
| 9 | `/planificare` | Planificare: arhitectură, alegerea stack-ului, estimare de timp și cost, riscuri. Scrie docs/plan.md înainte de cod. | Trebuie alese tehnologiile, costurile și termenele |
| 10 | `/planning-and-task-breakdown` | Împarte planul în sarcini mici, în ordine, fiecare cu un mod de verificare. | Planul e gata și trebuie împărțit în sarcini |
| 11 | `/git-workflow-and-versioning` | Git: ramuri, commituri mici, mesaje, versiuni, changelog, conflicte. Commit și push doar la cerere. | Pornești un repo sau ai un conflict în Git |
| 12 | `/documentation-and-adrs` | Cum se scriu deciziile de arhitectură (ADR), comentariile și documentația care explică motivul. | Iei o decizie greu de schimbat mai târziu |

### Blocul 2: Design

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 13 | `/concept-vizual` | Pas obligatoriu înainte de orice cod de interfață: concept vizual original, referințe, semnătură, paletă, tipografie, mișcare. | Mereu, înainte de orice cod de interfață |
| 14 | `/ux-heuristics` | Găsește și ordonează problemele de utilizabilitate: navigare, formulare, confuzie, abandon (Nielsen, Krug). | Desenezi pagini sau oamenii se încurcă în site |
| 15 | `/logo-design` | Logo original în SVG: concept, construcție, variante, verificare la dimensiuni mici, planșă de prezentare. | Nu ai logo |
| 16 | `/better-typography` | Reguli măsurabile de tipografie web: scară, lungimea rândului, spațiere, fonturi, sublinieri. | Alegi fonturi sau textul se citește greu |
| 17 | `/better-colors` | Reguli măsurabile de culoare: palete OKLCH, contrast, temă deschisă și închisă. | Alegi paleta sau tema închisă |
| 18 | `/frontend-design` | Transformă direcția aleasă în interfață, fără aspect de șablon generat. | Construiești interfața din conceptul ales |
| 19 | `/prototype` | Construiește variante care diferă printr-un singur lucru, ca să alegi una. | Vrei să compari două sau trei variante reale |
| 20 | `/awwwards` (opțional) | Site de prezentare la nivel Awwwards: direcție, scenă, ritm, capturi și critică. | Vrei un site de prezentare spectaculos |
| 21 | `/copywriting` | Texte pentru pagini: titlu, beneficii, dovezi, apel la acțiune. Scrie în limba site-ului. | Scrii textele paginilor |

### Blocul 3: Frontend

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 22 | `/typescript-tailwind` | TypeScript strict și Tailwind v4: tipuri la granițe, tsconfig, tokeni @theme, variante, greșeli frecvente. | Pornești proiectul sau ai erori de tipuri și stil |
| 23 | `/shadcn` | shadcn/ui: adaugă, compune, stilizează și repară componente; registre, teme, components.json, formulare. | Ai nevoie de butoane, ferestre, meniuri, tabele |
| 24 | `/react-best-practices` | React și Next.js App Router: Server Components, cascade de cereri, bundle, re-randări. La scriere și refactorizare. | Scrii sau rescrii componente React |
| 25 | `/modern-web-guidance` | Ghiduri Chrome locale pentru HTML/CSS/JS modern: dialog, popover, container queries, formulare, INP, compatibilitate Baseline. | Vrei soluția nativă a browserului pentru un element |
| 26 | `/stare-si-formulare` | Stare și formulare în React: URL, server, client, Zustand; react-hook-form + Zod, Server Actions, erori accesibile. | Ai un formular, un filtru sau un coș |
| 27 | `/better-layout` | Layout și responsive: spațiere, grile, aliniere, container queries, lățimi mici. | La fiecare pagină: spațiere, grile, ecrane mici |
| 28 | `/better-accessibility` | Accesibilitate: tastatură, focus, semantică, ARIA, formulare, cititor de ecran, mișcare redusă. | La fiecare pagină: tastatură, focus, cititor de ecran |
| 29 | `/mobile-native` | Interfață web care se simte nativă pe telefon: gesturi, zone sigure, tastatură, apăsări, derulare. | Site-ul trebuie să se simtă bine pe telefon |
| 30 | `/miscare-3d` | Alege unealta de mișcare sau 3D (CSS, Motion, GSAP, R3F, dotLottie, Blender), bugete pe mobil, mișcare redusă, modele și randări din Blender pentru web. | Înainte de orice animație sau scenă 3D |
| 31 | `/frontend-atlas` | Peste 460 de rețete cu cod: animații GSAP, Motion și CSS, scroll, text, fundaluri, WebGL, tranziții, plus audit de mișcare. | Cauți un efect și vrei codul lui |
| 32 | `/gsap` | GSAP 3.15: timeline, ScrollTrigger, pluginuri, useGSAP în React, performanță. Alegerea uneltei o face miscare-3d. | Faci o animație legată de derulare sau o secvență |
| 33 | `/lenis` | Derulare lină cu Lenis: legătura cu GSAP fără două motoare de cadre, Next.js, modale, WebGL, mișcare redusă. | Vrei derulare lină |
| 34 | `/react-view-transitions` | Tranziții între pagini și elemente comune cu &lt;ViewTransition> în React și Next.js App Router. | Vrei tranziții între pagini |
| 35 | `/threejs` | Three.js și React Three Fiber: scenă, lumini, materiale, shadere, modele, fizică, postprocesare, performanță. | Construiești o scenă 3D |
| 36 | `/review-animations` | Verifică animațiile din cod: durată, ritm, întrerupere, mișcare redusă. | Ai terminat animațiile și vrei o a doua părere |
| 37 | `/compatibilitate-browsere` | Compatibilitate între browsere: Baseline, browserslist, Safari și iOS, alternative, test pe Chromium, Firefox, WebKit. | Ceva merge în Chrome, dar nu în Safari |
| 38 | `/pwa` | PWA în Next.js: manifest, service worker, offline, instalare, notificări push, limite iOS. | Site-ul trebuie instalat pe telefon sau să trimită notificări |
| 39 | `/web-i18n-next-intl` | Site în mai multe limbi cu next-intl: rute, mesaje, date, monedă, plural. | Site-ul are mai multe limbi |
| 40 | `/maplibre` | Hărți și date geospațiale cu MapLibre: surse gratuite (OpenFreeMap), PMTiles, stil, teren, marcaje. | Ai nevoie de o hartă sau de date geografice |
| 41 | `/next-dev-loop` (opțional) | Verifică în aplicația pornită fiecare modificare, cu uneltele Next.js. | Lucrezi mult la o aplicație Next.js și vrei verificare continuă |
| 42 | `/next-cache-components-optimizer` (opțional) | Cache Components în Next.js 16: ce se pune în `use cache`, ce rămâne dinamic. Nu se combină cu vinext. | Paginile Next.js se încarcă greu din cauza datelor |
| 43 | `/videojs` (opțional) | Player audio și video cu Video.js 10: HLS, subtitrări, accesibilitate, React. | Ai player video sau audio |
| 44 | `/phaser` (opțional) | Jocuri 2D în browser cu Phaser: scene, fizică, sprite-uri, intrări, sunet, integrare în Next.js. | Faci un joc în browser |
| 45 | `/web3-sigur` (opțional) | Web3: conectare portofel, semnături, tranzacții pe rețea de test, riscuri. Fără chei private în cod. | Ai nevoie de portofel cripto |
| 46 | `/chrome-extension` (opțional) | Extensii Chrome Manifest V3: content scripts, service worker, permisiuni, publicare. | Faci o extensie pentru Chrome |
| 47 | `/wxt-docs` (opțional) | Documentația WXT pentru extensii: proiect, scripturi, mesaje, publicare. | Faci extensia cu WXT, pentru mai multe browsere |

### Blocul 4: Backend și date

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 48 | `/backend-design` | Proiectează backendul și baza de date, fără cod. Așteaptă aprobarea ta. | Aplicația are conturi, comenzi sau alte date |
| 49 | `/design-postgres-tables` | Reguli pentru tabele Postgres: tipuri, chei, constrângeri, indexuri. | Definești tabelele |
| 50 | `/api-and-interface-design` | Proiectează API-uri clare: contract, erori, paginare, versiuni. | Definești un API |
| 51 | `/graphql-schema` (opțional) | Proiectează scheme GraphQL: tipuri, nullabilitate, paginare, mutații, erori, securitate. | Ai ales GraphQL în loc de REST |
| 52 | `/backend-build` | Construiește backendul aprobat, cu teste, sau repară ce au găsit auditurile. | Designul e aprobat sau backendul are probleme de reparat |
| 53 | `/backend-nextjs` | Backend în Next.js: Server Actions, Route Handlers, joburi, căutare Postgres, cache, API-uri externe, webhooks idempotente. | Scrii logică de server |
| 54 | `/supabase` | Supabase: RLS, chei, Storage, Realtime, Auth, Edge Functions, CLI. Codul pentru conturi în Next.js: backend-nextjs. | Ai nevoie de conturi, login cu Google, fișiere, timp real |
| 55 | `/firebase` | Firebase: Auth, Firestore, Storage, Hosting, reguli de securitate, teste pe emulator. | Planul a ales Firebase: timp real, fără internet, aplicație de telefon sau proiect existent |
| 56 | `/supabase-postgres-best-practices` | Postgres rapid și sigur: indexuri, interogări lente, conexiuni, RLS eficient, blocări. | O interogare e lentă |
| 57 | `/postgres-database-migration` | Migrări Postgres fără oprire și fără pierderi de date. | Schimbi structura unei baze care are deja date |
| 58 | `/operare-date` | Backup și restaurare testată pentru Supabase, import și export CSV/Excel, rapoarte SQL. | Vrei copii de siguranță, import, export sau rapoarte |
| 59 | `/payload` | CMS și panou de administrare cu Payload: colecții, acces, câmpuri, hook-uri. | Clientul vrea să schimbe singur textele și produsele |
| 60 | `/stripe-best-practices` | Stripe: Checkout, abonamente, webhooks, portal client, taxe, chei restricționate, erori de integrare. | Încasezi cu cardul sau ai abonamente |
| 61 | `/plati-romania` | Plăți în România: Stripe față de Netopia, lei, facturare și e-Factura, TVA, rambursări, SCA. | Încasezi în lei sau emiți facturi în România |
| 62 | `/magazin-online` | Magazin online: produse, coș, stoc, comenzi, livrare în România, retur 14 zile, SEO de produs. | Vinzi produse |
| 63 | `/resend` | Trimite și primește emailuri cu Resend: API, domeniu, webhooks, șabloane, erori. | Site-ul trimite emailuri |
| 64 | `/react-email` | Șabloane de email în React: componente, stil, previzualizare, compatibilitate cu clienții de email. | Desenezi emailurile |
| 65 | `/email-best-practices` | Livrabilitate și conformitate email: SPF, DKIM, DMARC, consimțământ, dezabonare, respingeri. | Emailurile ajung în spam |
| 66 | `/ai-sdk` | AI SDK de la Vercel: streaming, unelte, ieșire structurată, chat în React, furnizori, costuri. | Vrei chat sau alte funcții AI în site |
| 67 | `/upstash-ratelimit-js` | Limitarea cererilor cu Upstash: login, API, Server Actions; algoritmi, chei, răspuns 429. | Ai login, formulare publice sau ceva ce costă la fiecare cerere |
| 68 | `/turnstile-spin` | Adaugă Cloudflare Turnstile (anti-spam) la formulare: widget, verificare pe server, test. | Primești spam prin formulare |

### Blocul 5: Teste și calitate

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 69 | `/frontend-audit` | Audit funcțional frontend: pagini, componente, formulare, navigare, build, lint. Raport cu STATUS. Nu modifică codul. | Blocul de frontend e gata |
| 70 | `/ui-ux-audit` | Audit UI/UX cu dovezi: ierarhie, stări, contrast, ținte tactile, axe-core. Raport cu STATUS. Nu modifică codul. | Blocul de frontend e gata |
| 71 | `/responsive-audit` | Verifică toate paginile la 9 lățimi, cu capturi: overflow, text tăiat, meniuri. Raport cu STATUS. Nu modifică codul. | Blocul de frontend e gata |
| 72 | `/feature-completeness-audit` | Caută funcții lipsă sau promise: acțiuni fără pereche, butoane moarte, stări fără ieșire. Raport cu STATUS. Nu modifică codul. | Blocul de frontend e gata |
| 73 | `/frontend-fix` | Repară problemele de frontend găsite de audituri. Nu atinge backendul. | Un audit de frontend a dat FAIL |
| 74 | `/backend-audit` | Verifică backendul: endpointuri, validare, acces între conturi, RLS, migrări, teste. Raport cu STATUS. Nu modifică codul. | Blocul de backend e gata |
| 75 | `/vitest` | Vitest: configurare, teste, înlocuiri, acoperire. | Scrii teste pentru funcții și componente |
| 76 | `/write-tests` | Scrie teste unitare și de integrare pentru zonele importante. | Vrei teste pentru codul existent |
| 77 | `/playwright-best-practices` | Teste Playwright: end-to-end, regresie vizuală, autentificare, teste instabile, CI, accesibilitate, canvas. | Scrii teste în browser |
| 78 | `/playwright-cli` | Conduce un browser din terminal: deschide, apasă, completează, fotografiază. | Claude trebuie să deschidă site-ul și să se uite la el |
| 79 | `/e2e-testing` | Scrie și rulează teste cap-coadă cu Playwright. | Vrei să testezi site-ul ca un vizitator |
| 80 | `/bug-hunt` | Caută bug-uri reproductibile: cazuri-limită, dublu-click, rețea lentă. | Vrei să găsești bug-uri înaintea clienților |
| 81 | `/diagnosing-bugs` | Găsește cauza unui bug: reproducere, ipoteze, dovadă, test. | Ai un bug și nu știi de unde vine |
| 82 | `/k6` | Teste de încărcare cu k6: scenarii, praguri, browser. Doar pe sisteme proprii. | Aștepți mult trafic |
| 83 | `/audit-calitate` | Audit de calitate pe tot codul: complexitate, duplicare, cod mort, tipuri, erori. Raport cu STATUS. Nu modifică codul. | Blocul de teste e gata |
| 84 | `/refactor` | Îmbunătățește structura codului fără să schimbe ce face. | Codul merge, dar e greu de schimbat |

### Blocul 6: Securitate

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 85 | `/security-audit` | Audit de securitate pe cod: Semgrep, dependențe, secrete, OWASP, verificarea falsurilor. Raport cu STATUS. Nu modifică codul. | Înainte de lansare și după schimbări la login sau plăți |
| 86 | `/dependency-audit` | Verifică dependențele: vulnerabilități exploatabile, pachete abandonate, lanț de aprovizionare, actualizări sigure. | Lunar și înainte de lansare |
| 87 | `/secrets-audit` | Caută chei și parole în cod și istoricul Git cu Betterleaks, apoi rotire și curățare. Nu afișează valorile. | Înainte de primul push și înainte de lansare |
| 88 | `/pentest` | Încearcă să spargă aplicația ta, doar local sau pe staging. | Aplicația rulează local sau pe staging |
| 89 | `/security-fix` | Repară vulnerabilitățile confirmate, cu test pentru fiecare. | Un audit de securitate a dat FAIL |

### Blocul 7: Lansare

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 90 | `/hosting-domenii` | Alege hostingul gratuit sau plătit, domenii și DNS, scalare, costuri. Pași pentru Vercel și Cloudflare. | Alegi unde stă site-ul și ce domeniu are |
| 91 | `/cloudflare` | Platforma Cloudflare: Workers, R2, D1, KV, Queues, Durable Objects, Wrangler, limite și prețuri. | Găzduiești pe Cloudflare |
| 92 | `/docker` | Docker: Dockerfile în etape pentru Next.js, compose pentru dezvoltare, imagini mici și sigure. | Ai server propriu sau vrei același mediu peste tot |
| 93 | `/ci-cd-and-automation` | Verificări și publicare automate cu GitHub Actions. | Vrei ca testele să ruleze singure la fiecare modificare |
| 94 | `/observability-and-instrumentation` | Loguri structurate, măsurători și alerte utile. | Vrei să știi ce se întâmplă în producție |
| 95 | `/sentry-get-started` | Instalează Sentry în Next.js: erori, source maps, alerte, confidențialitate, plan gratuit. | Vrei să afli de erori înaintea clienților |
| 96 | `/seo` | SEO: structură, meta, canonical, sitemap, hreflang, conținut, linkuri interne, diagnostic de trafic. Auditul cu STATUS e /seo-audit. | Vrei să apari în Google |
| 97 | `/schema` | Date structurate JSON-LD: Organization, Product, Article, FAQ, Breadcrumb, validare. | Vrei rezultate bogate în Google: preț, stele, întrebări |
| 98 | `/core-web-vitals` | Repară LCP, INP și CLS, cele trei măsurători de viteză ale Google. | Lighthouse arată roșu sau portocaliu |
| 99 | `/next-performance` | Diagnostic pentru pagini Next.js lente: server, cache sau browser. Pornește de la o măsurătoare. | O pagină Next.js e lentă |
| 100 | `/next-bundle-optimizer` | Găsește și micșorează JavaScriptul trimis în browser. | Site-ul descarcă prea mult JavaScript |
| 101 | `/legal-ro` | Legal în România: GDPR, cookie-uri, termeni, politici, ANPC, licențe de cod, fonturi și imagini. Nu înlocuiește un avocat. | Înainte de lansare |
| 102 | `/analytics-fara-cookies` | Analytics fără cookie-uri cu Umami: evenimente, obiective, pâlnii, legătura cu GDPR. | Vrei să vezi câți oameni intră |
| 103 | `/documentation` | Scrie README și documentația, verificând fiecare comandă. | Proiectul e aproape gata |
| 104 | `/performance-audit` | Audit de performanță pe build de producție: Lighthouse, Core Web Vitals, bundle, API, DB. Raport cu STATUS. Nu modifică codul. | Înainte de lansare |
| 105 | `/seo-audit` | Audit SEO tehnic cu dovezi: meta, sitemap, robots, date structurate, indexare. Raport cu STATUS. Nu modifică codul. | Înainte de lansare |
| 106 | `/production-audit` | Verdict final înainte de lansare: reverifică build, teste, scanări, Lighthouse și toate rapoartele. Nu modifică codul. | Ultimul pas înainte de publicare |

### Blocul 8: După lansare

| Ordine | Comanda | Ce face | Când |
|---|---|---|---|
| 107 | `/operare` | Incidente, mentenanță și actualizări: runbook, postmortem, uptime, revenire, calendar lunar. | Site-ul e publicat |
| 108 | `/launch` | Plan de lansare și marketing: canale, calendar, listă de verificare, după lansare. | Anunți site-ul |
| 109 | `/ab-testing` | Teste A/B: ipoteză, mărimea eșantionului, durată, interpretare, greșeli statistice. | Ai destui vizitatori ca să compari două variante |
| 110 | `/predare-client` | Predare către client: conturi, acces, documente, instruire, garanție, facturare, listă finală. | Site-ul e pentru altcineva |
| 111 | `/skill-creator` | Creează și testează skilluri noi pentru Claude Code. | Vrei un skill al tău |
| 112 | `/actualizeaza-stack` | Caută versiuni și skilluri mai bune, propune schimbări, aplică după confirmare. | O dată la 2-3 luni |

<!-- /tabel -->
