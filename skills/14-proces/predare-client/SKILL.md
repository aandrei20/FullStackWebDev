---
name: predare-client
description: "Predare către client: conturi, acces, documente, instruire, garanție, facturare, listă finală."
---

# Predarea către client

Scopul: clientul poate continua fără tine. Rezultatul e folderul `docs/predare/`.

## 1. Conturile sunt ale clientului

Pentru fiecare serviciu: contul e creat pe emailul clientului, plata e pe cardul lui, tu ești invitat ca membru.

| Serviciu | Titular | Cine plătește | Accesul tău | Reînnoire |
|---|---|---|---|---|
| domeniu | client | | până la predare | data |
| hosting, bază de date | client | | membru, dacă faci mentenanță | |
| Stripe, facturare | **mereu** client | | cât e nevoie | |
| Search Console, analytics, email | client | | membru | |
| repo GitHub | client sau transferat | | colaborator | |

Domeniul cumpărat pe numele tău se transferă înainte de recepție. Un proiect rămas în contul tău personal e o problemă pentru amândoi.

## 2. Secretele

1. Se predau printr-un manager de parole cu partajare (Bitwarden, 1Password). Nu pe email, WhatsApp sau într-un document.
2. După predare **se schimbă toate cheile** pe care le-ai văzut în timpul lucrului.
3. Autentificarea în doi pași e pornită pe conturile clientului, iar codurile de rezervă sunt la client.
4. Predai lista **numelor** variabilelor de mediu, cu rolul fiecăreia, fără valori.

## 3. Ghidul clientului (`docs/predare/ghid.md`)

Pentru cineva care nu programează, cu capturi:

- Cum schimb un text, o poză, un preț. Cum adaug un articol sau un produs.
- Ce mărime au pozele și ce scriu la textul alternativ.
- Unde văd mesajele și comenzile.
- **Ce fac dacă site-ul nu merge:** verific de pe telefon, mă uit pe pagina de stare, sun la …
- Ce nu ating și de ce.

Fiecare sarcină are cel mult 7 pași. Testul: clientul face singur trei sarcini, iar tu taci și notezi unde s-a oprit.

## 4. Costuri și termene

Un tabel cu tot ce se plătește: serviciu, sumă, frecvență, următoarea plată, ce se întâmplă dacă nu e plătit. Notezi și ce e gratuit acum și pragul de la care se plătește.

## 5. Drepturile

- Ce cod trece la client și din ce moment (de obicei după plata integrală).
- Ce rămâne open-source, cu licențele din `THIRD_PARTY.md`.
- Ce fonturi și imagini au licență pe numele clientului.
- Dacă poți arăta proiectul în portofoliu: în scris.

## 6. Recepția și garanția

`docs/predare/proces-verbal.md`, ciornă, `[DE VERIFICAT DE JURIST]`:

```markdown
# Proces-verbal de recepție
Părți, proiect, adresa site-ului, versiunea (commit), data.
## Ce s-a livrat (din spec, punct cu punct: livrat / livrat parțial / amânat)
## Probleme cunoscute la predare
## Garanție: … zile, pentru defecte ale lucrurilor livrate. Răspuns în … zile lucrătoare
## Nu intră în garanție: cerințe noi, schimbări făcute de alții, servicii ale terților
## Mentenanță (separat): ce include, cât costă, cum se oprește
Semnături
```

Diferența dintre defect și cerere nouă se scrie cu exemple. E prima sursă de conflict.

## 7. Lista finală

- [ ] `/production-audit` are PASS
- [ ] Spec-ul verificat punct cu punct, împreună cu clientul
- [ ] Toate conturile pe numele clientului, cu doi pași
- [ ] Backup făcut în ziua predării și **restaurat de probă**
- [ ] Cheile schimbate, accesul tău redus la ce e în contract
- [ ] Datele de probă și conturile de test șterse din producție, după confirmare
- [ ] Textele legale verificate de jurist
- [ ] Monitorizarea trimite alerte și clientului
- [ ] Ghid, costuri, proces-verbal predate
- [ ] O întâlnire stabilită la 30 de zile

## Capcane

- Predare într-o singură ședință lungă. Două de 45 de minute, cu o săptămână între ele, prind întrebările reale.
- „Îți dau eu parola”: peste un an nu mai știe nimeni unde e.
- Garanție fără dată de sfârșit.

## Verificare

Clientul intră singur în fiecare cont, fără tine, și găsește data de expirare a domeniului.

Documentație: https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository · https://vercel.com/docs/projects/transferring-projects · https://supabase.com/docs/guides/platform/project-transfer
