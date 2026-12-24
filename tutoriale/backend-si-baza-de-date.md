# Backend și bază de date

Ai nevoie de backend dacă site-ul **ține minte** ceva: mesaje, conturi, comenzi, articole. Un site de prezentare fără formular nu are nevoie.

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

## 2. Designul, înainte de cod

```
/backend-design
```

**Ce face:** scrie `docs/backend/design.md`: tabele, API, drepturi. Nu scrie cod.
**Ce verifici tu:** ce date strângi (cât mai puține) și **cine ce vede**. Întrebarea bună: „poate un client să vadă comanda altuia?”
Dacă e bine, răspunzi că îl aprobi.

Pe dedesubt: `/design-postgres-tables` pentru tabele, `/api-and-interface-design` pentru API-ul REST. GraphQL are sens doar când mai multe aplicații cer aceleași date în forme diferite; atunci instalezi `/graphql-schema` (opțional).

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
| `supabase start` cere Docker | baza locală are nevoie de Docker Desktop pornit |

Mai departe: [Autentificare și plăți](autentificare-si-plati.md).
