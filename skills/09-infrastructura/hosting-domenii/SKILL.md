---
name: hosting-domenii
description: "Alege hostingul gratuit sau plătit, domenii și DNS, scalare, costuri. Pași pentru Vercel și Cloudflare."
---

# Hosting, domenii, scalare, costuri

## Prima întrebare: site-ul aduce bani cuiva?

Un site de firmă, un magazin, un site făcut contra cost pentru un client sau unul cu reclame e **comercial**. Planul gratuit Vercel (Hobby) interzice uzul comercial.

| Situație | Alegere |
|---|---|
| proiect personal, învățare, portofoliu fără servicii de vândut | Vercel Hobby, 0 lei |
| comercial, buget zero, site simplu sau static | Cloudflare Workers, gratuit |
| comercial, aplicație Next.js completă | Vercel Pro sau Cloudflare Workers plătit |
| vrei control total și știi să întreții un server | VPS cu Coolify și `docker` |

## Limite, verificate în decembrie 2026

| Furnizor | Gratuit | Comercial | Următoarea treaptă |
|---|---|---|---|
| Vercel Hobby | 100 GB transfer, 1 milion de apeluri de funcții pe lună, 100 de publicări pe zi, loguri o oră | **nu** | 20 USD pe utilizator pe lună |
| Cloudflare Workers | 100.000 de cereri pe zi, 10 ms de procesor pe cerere, fișiere statice nelimitat | nu am găsit o interdicție; fără date de card colectate pe site | 5 USD pe lună |
| Netlify Free | 300 de credite pe lună; o publicare consumă 15 | nespecificat pe pagina de prețuri | 9 USD pe lună |
| Firebase Hosting | 10 GB, 360 MB transfer pe zi; doar site static | nespecificat pe pagina de prețuri | Blaze, plată după consum; App Hosting (Next.js) cere Blaze |
| Coolify | programul e gratuit; ai nevoie de un server cu 2 CPU, 2 GB RAM | da | prețul serverului |

Le reverifici înainte de o decizie: https://vercel.com/docs/plans/hobby · https://developers.cloudflare.com/workers/platform/limits/ · https://www.netlify.com/pricing/ · https://firebase.google.com/pricing

## Publicare pe Vercel

1. Codul e pe GitHub, cu verificările verzi (`ci-cd-and-automation`).
2. https://vercel.com/new → alegi repo-ul → Deploy.
3. Settings, Environment Variables: pui valorile separat pentru Production și Preview. Preview nu folosește baza de producție.
4. Regiunea funcțiilor: aceeași zonă cu baza de date (de exemplu Frankfurt, `fra1`). Diferența se simte la fiecare pagină.
5. Fiecare ramură primește o adresă de probă. Ce ajunge în `main` se publică.

Revenirea la versiunea anterioară: Deployments → versiunea bună → Instant Rollback. O încerci o dată **înainte** de lansare.

## Publicare pe Cloudflare

Un site static: `output: "export"` în `next.config.ts`, apoi `npx wrangler deploy` cu `assets.directory` spre `out`.

O aplicație Next.js: `vinext` (https://github.com/cloudflare/vinext) sau `@opennextjs/cloudflare`. Verifici înainte lista funcțiilor nesuportate: la decembrie 2026, `vinext` nu avea Cache Components și nici optimizarea imaginilor și fonturilor la build. Limita de 10 ms de procesor pe planul gratuit se atinge ușor la pagini generate pe server. Detalii: `cloudflare`.

## Publicare pe Firebase

Are sens când proiectul folosește deja Firebase. Site static: Hosting. Next.js cu logică pe server: App Hosting, cu planul Blaze și o alertă de buget. Pașii: `firebase`.

## Domeniul

- Se cumpără **pe numele firmei sau al persoanei care deține site-ul**, cu emailul ei. Niciodată pe numele celui care programează.
- `.ro`: https://www.rotld.ro sau un partener acreditat. Pornești reînnoirea automată.
- Contul de la registrar are autentificare în doi pași.

## DNS

| Înregistrare | Rol |
|---|---|
| `A`, `AAAA`, `CNAME` | spre hosting. Valorile exacte le dă hostingul |
| `MX` | unde ajunge emailul |
| `TXT` SPF | cine are voie să trimită. **O singură înregistrare SPF** pe domeniu |
| `TXT` DKIM | semnătura emailurilor |
| `TXT` `_dmarc` | ce fac ceilalți cu emailurile false. Începi cu `v=DMARC1; p=none; rua=mailto:…`, apoi `quarantine` |
| `CAA` | cine are voie să emită certificate (opțional) |

**Mutarea fără oprire:**

1. Notezi toate înregistrările vechi, mai ales `MX` și `TXT`.
2. Cu o zi înainte scazi TTL la 300 de secunde.
3. Dacă schimbi serverele de nume și DNSSEC e pornit, îl oprești și aștepți expirarea înregistrării DS.
4. Copiezi tot la noul furnizor, apoi faci schimbarea.
5. Verifici site-ul **și emailul**. Lași hostingul vechi pornit câteva zile.

Alegi o singură adresă principală (cu sau fără `www`), iar cealaltă redirecționează permanent spre ea.

## Când crește traficul

Măsori întâi, apoi, în ordine: pagini puse în cache → imagini mai mici → indexuri și interogări (`supabase-postgres-best-practices`) → conexiuni prin pooler → joburi mutate în fundal → plan mai mare → abia apoi servere în plus. Testul de încărcare: `k6`, pe un mediu de probă, cu acordul furnizorului.

## Costuri

În `docs/costuri.md`, revizuit lunar:

| Serviciu | Plan | Limita | Consum acum | Alertă la | Cine plătește | Expiră |
|---|---|---|---|---|---|---|

Pui plafon de cheltuieli acolo unde există (Vercel: Spend Management; servicii AI: limită de credit).

## Capcane

- Site de client pe Vercel Hobby: poate fi oprit fără avertisment lung.
- Adresele de probă apar în Google: le pui `noindex` sau parolă.
- Variabilă de mediu adăugată, dar site-ul nu a fost publicat din nou: valoarea veche rămâne.
- Mutarea DNS fără `MX`: emailul firmei se oprește.

## Verificare

```bash
nslookup -type=A domeniul.ro
nslookup -type=TXT domeniul.ro
nslookup -type=TXT _dmarc.domeniul.ro
curl -sI https://domeniul.ro
curl -sI http://www.domeniul.ro
```

`https` răspunde 200, `http` și varianta cu `www` redirecționează. Trimiți un email de probă spre Gmail: „Afișați originalul” arată SPF, DKIM și DMARC cu PASS.

Documentație: https://vercel.com/docs · https://developers.cloudflare.com/workers/ · https://support.google.com/a/answer/81126 · https://coolify.io/docs
