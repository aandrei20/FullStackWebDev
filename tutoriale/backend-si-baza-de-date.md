# Backend și bază de date

Ai nevoie de backend dacă site-ul **ține minte** ceva: mesaje, conturi, comenzi, articole. Un site de prezentare fără formular nu are nevoie.

> Lucrezi cu `/site`? Pașii 2, 3 și 8 pornesc singuri. Tu aprobi designul. Comenzile de mai jos îți trebuie când lucrezi fără `/site`.

## Supabase sau Firebase?

Amândouă îți dau conturi, bază de date, fișiere și timp real. Folosești **una singură**. `/planificare` alege după proiect; pe scurt:

| Alegi | Când |
|---|---|
| **Supabase** | comenzi, rezervări, stoc, rapoarte, magazin, panou de administrare; datele de cont trebuie să stea în UE |
| **Firebase** | chat sau liste comune care merg și fără internet; ai și aplicație de telefon; ai deja proiect Firebase |

Nu ești sigur? Supabase. Urmează pasul 1. Pentru Firebase, pasul [1b](#1b-cont-și-proiect-firebase).

## 1. Cont și proiect Supabase

Supabase îți dă bază de date Postgres, conturi de utilizator, fișiere și timp real. Planul gratuit ajunge la început, dar **nu are copii de siguranță** și oprește proiectele nefolosite.

1. https://supabase.com → **Start your project** → te conectezi cu GitHub.
2. **New project**: nume, o parolă generată (o salvezi în managerul de parole), regiunea **Frankfurt**.
3. Aștepți un minut sau două până e gata.

**Cheile:** în proiect, Settings → API Keys. În folderul site-ului, Claude creează `.env.example` cu numele lor; tu copiezi valorile în `.env.local`.

| Cheie | Poate ajunge în browser? |
|---|---|
| adresa proiectului, cheia `publishable` | da |
| cheia `secret`, parola bazei | **niciodată** |

## 1b. Cont și proiect Firebase

1. https://console.firebase.google.com → te conectezi cu Google → **Create a project**.
2. **Firestore Database** → **Create database** → ediția **Standard**, locația **europe-west3 (Frankfurt)**, **production mode**. Locația nu se mai poate schimba. Nu alegi „test mode”: lasă baza deschisă oricui.
3. **Authentication** → **Get started** → pornești **Email/Password** și, dacă vrei, **Google**.
4. **Project settings** → **Your apps** → iconița web: vezi configurarea aplicației. O copiezi în `.env.local`, după numele din `.env.example`.

Ceri: `/firebase notițe private pentru fiecare utilizator, cu reguli și teste`.

| Valoare | Poate ajunge în browser? |
|---|---|
| `apiKey`, `projectId` și restul configurării web | da; protecția o dau **regulile de securitate** |
| fișierul contului de serviciu (Service accounts → Generate new private key) | **niciodată** |

**Ce costă:** conturile, baza mică și un site static intră în planul gratuit, Spark. **Fișierele încărcate, publicarea pe Firebase a unei aplicații Next.js și copiile de siguranță programate cer planul Blaze**, cu card. Site-ul Next.js poate sta și la alt hosting, cu datele în Firebase. Înainte să treci pe Blaze pui o alertă de buget. Alerta te anunță, nu oprește cheltuiala.

**De știut:** Firebase prelucrează datele de cont numai în Statele Unite. Se scrie în politica de confidențialitate ([Legal](legal.md)).

**Testele de reguli** rulează pe calculatorul tău și cer Java 25 sau mai nou (https://adoptium.net):

```
npx firebase-tools emulators:exec --project demo-test --only auth,firestore,storage "npm test"
```

**Trebuie să vezi** testele trecute. Mesajele `PERMISSION_DENIED` din timpul rulării sunt încercările refuzate, adică ce vrei.

## 2. Designul, înainte de cod

```
/backend-design
```

**Ce face:** scrie `docs/backend/design.md`: tabele, API, drepturi. Nu scrie cod.
**Ce verifici tu:** ce date strângi (cât mai puține) și **cine ce vede**. Întrebarea bună: „poate un client să vadă comanda altuia?”
Dacă e bine, răspunzi că îl aprobi.

Pe dedesubt: `/design-postgres-tables` pentru tabele (la Firebase, colecțiile și regulile vin din `/firebase`), `/api-and-interface-design` pentru API-ul REST. GraphQL are sens doar când mai multe aplicații cer aceleași date în forme diferite; atunci instalezi `/graphql-schema` (opțional).

## 3. Construcția

```
/backend-build
```

Lucrează în pași mici și scrie teste. `/backend-nextjs` ține regulile: logica de pe server, verificarea datelor primite și **autorizarea**, adică verificarea proprietarului la fiecare acces.

## 4. Ce mai poți cere

| Vreau | Cer |
|---|---|
| oamenii să încarce poze | `/supabase încărcare de poze, maximum 5 MB, vizibile doar proprietarului` |
| lista să se actualizeze singură | `/supabase timp real pentru lista de comenzi`, cu codul din `/backend-nextjs` |
| ceva să ruleze noaptea | `/backend-nextjs job zilnic care trimite rezumatul` |
| căutare care iartă greșelile de scriere | `/backend-nextjs căutare în produse` |
| date de la alt serviciu (curs, vreme) | `/backend-nextjs curs valutar, cu timp limită și valoare de rezervă` |
| pagini mai rapide prin cache | `/backend-nextjs ce punem în cache și cât timp` |
| hartă cu magazine | `/maplibre hartă cu cele trei locații` |
| zone de livrare, rute, distanțe | `/maplibre zone de livrare`, cu PostGIS în bază |
| asistent AI în site | `/ai-sdk chat care răspunde din întrebările frecvente`. Pui limită de cheltuieli la furnizor |
| clientul să schimbe singur textele | `/payload` |
| conectare cu portofel cripto | `/web3-sigur` (opțional) |

`/payload` înseamnă și CMS, și **panou de administrare**: produse, articole, imagini, conturi de redactor.

## 5. Schimbări în baza de date

Secțiunile 5, 6 și 7 sunt pentru Supabase. Pe Firebase nu există migrări SQL: ceri `/firebase` pentru indexuri, copii de siguranță și schimbarea formei datelor.

Baza se schimbă prin **migrări**: fișiere numerotate care descriu fiecare modificare. Ceri: „adaugă telefon la clienți, cu migrare”. `/postgres-database-migration` știe cum se schimbă un tabel mare fără să oprească site-ul.

> Când Claude îți arată o comandă cu `DROP`, `DELETE`, `TRUNCATE` sau `db reset --linked`, te oprești și întrebi: „pe ce bază rulează și avem copie?”

## 6. Interogări lente

```
/supabase-postgres-best-practices pagina de comenzi se încarcă în 4 secunde
```

Găsește interogarea, arată planul ei și propune indexul potrivit. Același skill spune când ai nevoie de coloane `jsonb` (date fără formă fixă) în loc de o bază NoSQL separată.

## 7. Copii, import, rapoarte

`/operare-date` face trei lucruri:

- **copie de siguranță zilnică**, criptată, în alt loc decât baza;
- **import și export** CSV și Excel, cu diacritice corecte;
- **rapoarte**: vânzări pe zile, clienți noi.

O copie nerestaurată niciodată e o speranță. Ceri: „hai să facem restaurarea de probă”.

## 8. Auditul

```
/backend-audit
```

**Trebuie să vezi** `STATUS: PASS` în `docs/audit/backend/backend-audit.md`. La FAIL scrii `/backend-build` și îi spui să repare ce e în raport.

## Dacă ceva nu merge

| Ce vezi | Cauza obișnuită |
|---|---|
| lista e goală, deși sunt date | regulile de acces (RLS) nu dau voie; e protecția, nu o defecțiune |
| „Invalid API key” | cheie copiată greșit sau din alt proiect; repornești `npm run dev` după ce schimbi `.env.local` |
| merge local, nu merge publicat | variabilele nu sunt puse și la hosting |
| proiectul Supabase scrie „Paused” | a stat nefolosit; îl repornești din panou |
| Firebase: `PERMISSION_DENIED` | regulile refuză; ceri `/firebase de ce e refuzată citirea asta?`. Nu pui `if true` |
| Firebase: „requires an index” | mesajul are un link care creează indexul; ceri să fie trecut și în `firestore.indexes.json` |
| `supabase start` cere Docker | baza locală are nevoie de Docker Desktop pornit |

Mai departe: [Autentificare și plăți](autentificare-si-plati.md).
