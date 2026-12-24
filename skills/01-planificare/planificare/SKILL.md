---
name: planificare
description: "Planificare: arhitectură, alegerea stack-ului, estimare de timp și cost, riscuri. Scrie docs/plan.md înainte de cod."
---

# Planificare

Rezultatul e un document pe care îl înțelege și cineva care nu programează. Nu scrii cod în acest pas.

## Pașii

1. **Citești ce există**: `docs/spec.md` (din `spec-driven-development`), cercetarea din `customer-research`, codul, dacă proiectul nu e gol.
2. **Pui doar întrebările care schimbă alegerea** și la care nu ai deja răspuns:
   - E comercial? (exclude planuri gratuite, vezi `hosting-domenii`)
   - Are conturi de utilizator? Are plăți? Ce date personale păstrează?
   - Cine schimbă textele și pozele după lansare și cât de des?
   - Câte limbi? Câți vizitatori, aproximativ? Cine plătește hostingul?
3. **Alegi stack-ul** din tabel, cu motiv pentru fiecare bucată.
4. **Notezi riscurile** și estimezi.
5. **Scrii `docs/plan.md`** și îl arăți utilizatorului înainte de cod.

## Ce stack pentru ce proiect

E un punct de pornire, nu o regulă. Proiectul existent își păstrează tehnologiile, iar preferința utilizatorului are prioritate.

| Proiect | Pornire | Nu ai nevoie de |
|---|---|---|
| Prezentare, portofoliu, pagină de campanie | Next.js cu pagini statice | bază de date, login, CMS |
| Firmă sau blog, textele le schimbă clientul | Next.js + Payload | aplicație separată de admin |
| Aplicație cu conturi | Next.js + Supabase (Postgres, Auth, Storage) + Drizzle | server separat, microservicii |
| Magazin | `magazin-online` | platformă separată, până apar mai multe depozite sau regiuni |
| Joc | `phaser` | bază de date, dacă nu există clasament |
| Extensie de browser | `chrome-extension`, `wxt-docs` | Next.js |

**Arhitectura implicită:** o singură aplicație, componente pe server, un singur strat prin care se citesc datele, un singur Postgres. Se desparte ceva abia când există un motiv măsurat: alt ritm de publicare, altă echipă, încărcare care îneacă restul.

**Compatibilități de verificat înainte de alegere:**
- Payload acceptă doar anumite versiuni de Next.js: `npm view @payloadcms/next peerDependencies`.
- Versiunile Next.js cu suport: https://nextjs.org/support-policy. Versiunile Node: https://nodejs.org/en/about/previous-releases.
- Limitele hostingului: timp de rulare, memorie, cereri, uz comercial.

## Estimarea

1. Împarți în bucăți de cel mult o zi.
2. Pentru fiecare: optimist (O), probabil (M), pesimist (P). Valoarea: `(O + 4 × M + P) / 6`. Abaterea: `(P − O) / 6`.
3. Totalul e suma valorilor. Abaterea totală e **rădăcina** din suma pătratelor, nu suma abaterilor.
4. Dai un interval: total ± 2 × abaterea totală.

Exemplu, în zile:

| Bucată | O | M | P | Valoare | Abatere |
|---|---|---|---|---|---|
| Pagini de prezentare | 2 | 3 | 7 | 3,5 | 0,83 |
| Login și cont | 1 | 2 | 6 | 2,5 | 0,83 |
| Plăți | 2 | 4 | 9 | 4,5 | 1,17 |
| **Total** | | | | **10,5** | **1,66** |

Interval: 7 până la 14 zile.

Se adaugă separat, pentru că se uită mereu: textele și pozele de la client, runde de modificări, testare pe telefon, partea legală, lansarea și prima lună de după. Timpul în care lucrează un agent nu e timpul omului care verifică și decide: le scrii separat.

## Forma documentului `docs/plan.md`

```markdown
# Plan: <proiect>
## Ce construim (3 propoziții)
## Ce NU construim în prima versiune
## Arhitectura
Schemă scurtă: browser → aplicație → bază de date și servicii externe.
## Decizii
| Decizie | Ales | Respins | De ce | Când o reconsiderăm |
## Date personale: ce păstrăm, unde, cât timp
## Costuri lunare: gratuit până la…, apoi…
## Riscuri
| Risc | Cum îl observăm devreme | Ce facem |
## Etape și estimare (interval, cu presupuneri)
```

Deciziile greu de întors primesc și un ADR, cu `documentation-and-adrs`. Împărțirea în sarcini: `planning-and-task-breakdown`.

## Capcane

- **O singură cifră** ca estimare. Va fi reținută ca promisiune.
- **Stack ales pentru că e nou.** Întrebarea bună e „ce se strică dacă folosim varianta simplă?”.
- **Costul serviciilor uitat.** Fiecare serviciu extern are o limită gratuită și un prag; ambele intră în tabel.
- **Risc fără semn de alarmă.** „Ar putea fi lent” nu ajută. „Lista are peste 5.000 de rânduri și depășește 300 ms” ajută.

## Verificare

Documentul e gata când fiecare cerință din spec apare într-o etapă, fiecare serviciu are cost și limită, fiecare decizie are o variantă respinsă, iar utilizatorul a confirmat.

Surse: https://nextjs.org/docs/app/guides/self-hosting · https://adr.github.io · https://payloadcms.com/docs/production/deployment
