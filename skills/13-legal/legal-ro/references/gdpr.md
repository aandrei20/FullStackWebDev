# GDPR, pe cod real

## 1. Inventarul

Cauți în proiect: formulare, tabele cu email, telefon, adresă, IP, loguri, unelte externe. Completezi `docs/legal/registru.md`:

| Date | De unde | Pentru ce | Temei | Unde stau | Cât timp | Cine le mai vede |
|---|---|---|---|---|---|---|
| nume, email, mesaj | formular contact | răspuns la cerere | pași înaintea unui contract, art. 6(1)(b) | Supabase, UE | 12 luni `[DE VERIFICAT]` | Resend |
| comenzi, facturi | magazin | contract, contabilitate | contract; obligație legală | Supabase, program de facturare | termenul contabil legal `[DE VERIFICAT]` | curier, Stripe |
| email newsletter | bifă separată | trimitere de noutăți | acord, art. 6(1)(a) | furnizor de email | până la retragere | furnizorul |

Regula: dacă nu poți scrie de ce ai nevoie de un câmp, îl scoți din formular.

## 2. Furnizorii

Hosting, bază, email, plăți, erori, statistici. Pentru fiecare: contract de prelucrare (DPA) acceptat, regiunea datelor (alegi UE unde se poate), temeiul transferului în afara UE. Linkurile spre DPA se notează în registru.

## 3. Drepturile oamenilor, în cod

| Drept | Ce construiești |
|---|---|
| acces și portabilitate | export al propriilor date în JSON, din cont sau la cerere |
| ștergere | ștergerea contului: datele se șterg sau se anonimizează; facturile rămân cât cere legea |
| rectificare | editare din cont |
| retragerea acordului | la fel de ușoară ca acordarea: link în fiecare email, buton în subsol |

Răspunsul la o cerere: cel mult o lună. Notezi data primirii și verifici identitatea fără să ceri mai multe date decât ai.

La ștergere incluzi: fișierele din Storage, listele de email, erorile din Sentry, copiile de siguranță (expiră singure; ștergerea se reface după o restaurare).

## 4. Ștergerea automată

```sql
select cron.schedule('sterge-mesaje-vechi', '15 3 * * *',
  $$delete from mesaje_contact where creat_la < now() - interval '12 months'$$);
```

## 5. Minorii și datele sensibile

Sănătate, religie, date biometrice, copii: te oprești și ceri un jurist **înainte** de proiectare. În România, acordul pentru servicii online îl poate da singur cineva de la 16 ani.

## 6. Analiza de impact (DPIA)

Necesară la risc ridicat: urmărire sistematică, profilare cu efecte, date sensibile la scară mare. Lista ANSPDCP: https://www.dataprotection.ro

## Verificare

Creezi un cont de probă, îl folosești, ceri exportul, îl ștergi. Cauți emailul în bază, Storage, Sentry, furnizorul de email: nu mai apare, în afară de ce cere legea.

Surse: https://eur-lex.europa.eu/eli/reg/2016/679/oj/ron · https://www.edpb.europa.eu · https://www.dataprotection.ro
