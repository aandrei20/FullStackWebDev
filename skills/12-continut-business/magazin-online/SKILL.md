---
name: magazin-online
description: "Magazin online: produse, coș, stoc, comenzi, livrare în România, retur 14 zile, SEO de produs."
---

# Magazin online

## Pe ce construiești

| Situație | Alegere |
|---|---|
| până la câteva sute de produse, o singură țară, vrei o singură aplicație | **Payload** cu `@payloadcms/plugin-ecommerce` |
| câteva produse, fără panou de admin | tabelele de mai jos, cu Stripe Checkout |
| mai multe depozite, regiuni, promoții complexe | **Medusa** (https://docs.medusajs.com), server separat cu Postgres și Redis |
| clientul vrea ceva gata făcut și plătește abonament | Shopify sau similar |

Pluginul Payload e în **beta**: fixezi versiunea exactă și citești lista de schimbări la fiecare actualizare. Livrarea, taxele și facturarea rămân de făcut.

## Datele

Reguli care nu se negociază: prețuri în bani (întregi), prețul și numele **copiate** în linia de comandă (produsul se poate schimba mâine), stocul nu poate fi negativ.

```sql
create table variante (
  id uuid primary key default gen_random_uuid(),
  cod text not null unique,
  nume text not null,
  pret_bani integer not null check (pret_bani >= 0),
  stoc integer not null default 0 check (stoc >= 0)
);
create type stare_comanda as enum ('in_asteptare','platita','expediata','livrata','anulata','returnata');
create table comenzi_magazin (
  id uuid primary key default gen_random_uuid(),
  numar bigint generated always as identity unique,
  stare stare_comanda not null default 'in_asteptare',
  email text not null,
  livrare_bani integer not null check (livrare_bani >= 0),
  total_bani integer not null check (total_bani >= 0),
  expira_la timestamptz not null default now() + interval '1 hour',
  creata_la timestamptz not null default now()
);
create table linii_comanda (
  comanda_id uuid not null references comenzi_magazin(id) on delete cascade,
  varianta_id uuid not null references variante(id),
  nume text not null,
  pret_bani integer not null,
  cantitate integer not null check (cantitate between 1 and 100),
  primary key (comanda_id, varianta_id)
);
create index linii_varianta on linii_comanda (varianta_id);
```

## Stocul, fără să vinzi de două ori ultima bucată

Rezervi la începutul plății, într-o singură instrucțiune cu condiție. Baza decide cine a fost primul:

```sql
update variante set stoc = stoc - $2 where id = $1 and stoc >= $2 returning id;
```

Niciun rând întors înseamnă „nu mai e pe stoc”: anulezi toată tranzacția și spui omului care produs lipsește. Variantele se actualizează mereu în ordinea id-ului, ca două comenzi să nu se blocheze reciproc.

Rezervarea neplătită se eliberează o singură dată, la `checkout.session.expired` sau din job:

```sql
with expirate as (
  update comenzi_magazin set stare = 'anulata'
  where stare = 'in_asteptare' and expira_la < now() returning id
), inapoi as (
  select l.varianta_id, sum(l.cantitate)::int as bucati from linii_comanda l join expirate e on e.id = l.comanda_id group by 1
)
update variante v set stoc = v.stoc + i.bucati from inapoi i where v.id = i.varianta_id;
```

Dacă plata reușește după expirare, comanda nu trece singură pe `platita`: verifici stocul din nou sau rambursezi și anunți omul.

## Coșul și plata

- În browser ții doar id-uri și cantități (`stare-si-formulare`). La fiecare afișare, serverul întoarce prețul și stocul curente.
- Costul livrării se vede **în coș**, nu la ultimul pas.
- Se poate cumpăra fără cont.
- Plata, webhook-ul și factura: `plati-romania`. Comanda e plătită doar când spune webhook-ul.
- Butonul final spune că urmează o plată: „Comandă și plătește”. E o cerință legală.

## Livrare în România

- Curieri cu API: FAN Courier, Sameday (cu easybox), Cargus, DPD, sau un intermediar. AWB-ul se creează dintr-un job, cu id-ul comenzii ca referință, ca să nu apară două.
- Adresa: județ și localitate din listă, nu text liber. Cod poștal opțional. Telefon obligatoriu pentru curier.
- **Ramburs:** rată mai mare de retur. Confirmi comanda și ții evidența separat de plățile cu cardul.

## Retur și informații obligatorii

Clientul persoană fizică are 14 zile să se retragă fără motiv. De la 19 iunie 2026, magazinele online trebuie să ofere și o funcție de retragere în site, în doi pași, cu confirmare pe email. Ce scrii și unde: `legal-ro`.

## Pagina de produs

Preț cu TVA, stoc, termen de livrare, cost de livrare, retur, dimensiuni și poze reale. Date structurate `Product` cu `Offer` (preț, monedă, disponibilitate) prin `schema`, identice cu ce se vede pe pagină. O variantă epuizată rămâne vizibilă, cu „Anunță-mă”.

Recenziile sunt reale și spui cum le verifici. Prețul tăiat este cel mai mic din ultimele 30 de zile.

## Capcane

- Preț sau reducere venite din browser.
- Stoc scăzut abia după plată: vinzi ce nu ai.
- `localStorage` cu prețuri vechi.
- Comanda ștearsă la anulare: se pierde istoricul contabil. Schimbi doar starea.

## Verificare

1. Stoc 1, două cumpărături pornite simultan: una reușește, cealaltă primește mesaj clar.
2. Trimiți din DevTools un preț modificat: totalul rămâne cel din bază.
3. Webhook dublat: o singură factură, un singur AWB.
4. Plată abandonată: după o oră stocul revine, o singură dată.
5. Retur parțial: suma, factura de stornare și stocul se potrivesc.

Documentație: https://payloadcms.com/docs/ecommerce/overview · https://docs.stripe.com/checkout/fulfillment · https://developers.google.com/search/docs/appearance/structured-data/product · https://anpc.ro
