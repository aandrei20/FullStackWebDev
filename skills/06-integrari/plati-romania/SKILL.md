---
name: plati-romania
description: "Plăți în România: Stripe față de Netopia, lei, facturare și e-Factura, TVA, rambursări, SCA."
---

# Plăți în România

Completează `stripe-best-practices` cu ce e specific aici. Taxele și comisioanele se schimbă: **le verifici la sursă la fiecare proiect** și confirmi partea fiscală cu un contabil.

## Alegerea

| Ce vinzi | Pornire | De ce |
|---|---|---|
| servicii, produse fizice, abonamente | **Stripe Checkout** | pagina de plată e a lor, deci datele cardului nu trec pe la tine |
| clienți mai ales din România, contract și suport în română, plată în rate cu bănci locale | **Netopia** (sau altă platformă locală) | relație directă cu băncile de aici |
| produse digitale către multe țări, fără să te ocupi de TVA-ul fiecăreia | **vânzător intermediar**: Stripe Managed Payments, Paddle, Polar | ei sunt vânzătorul oficial și plătesc TVA-ul |

Stripe Managed Payments acceptă firme din România doar pentru produse digitale livrate automat. Serviciile și produsele fizice nu intră.

Comisioane Stripe pentru firme din România, verificate în decembrie 2026: card standard din SEE 1,5% + 1,00 RON; premium 2,8% + 1,00 RON; din afara Europei 3,15% + 1,00 RON; conversie +2%; abonamente +0,7%. Pagina: https://stripe.com/en-ro/pricing. Comisioanele Netopia se negociază: ceri ofertă și compari pe suma medie a unei comenzi reale.

Exemplu de calcul: la o comandă de 100 lei, 1,5% + 1 leu înseamnă 2,50 lei. La 20 lei înseamnă 1,30 lei, adică 6,5%. Partea fixă contează la sume mici.

## Fluxul corect

1. Serverul calculează totalul **din baza de date** și creează comanda cu starea `in_asteptare`.
2. Creează sesiunea de plată, cu cheie de idempotență.
3. Omul plătește pe pagina Stripe.
4. **Webhook-ul**, nu pagina de succes, trece comanda pe `platita`.
5. Joburi din coadă: factură, email, AWB. Stocul **nu** se scade aici: a fost rezervat la începutul plății (`magazin-online`).

`date/plata.ts`

```ts
import "server-only";
import { stripe } from "@/lib/stripe";

type Linie = { nume: string; pretBani: number; cantitate: number }; // citite din bază, nu din browser

export async function pornestePlata(comanda: { id: string; email: string; expiraLa: Date; linii: Linie[] }, site: string) {
  const sesiune = await stripe.checkout.sessions.create({
    mode: "payment",
    locale: "ro",
    customer_email: comanda.email,
    client_reference_id: comanda.id,
    metadata: { comanda: comanda.id },
    line_items: comanda.linii.map((l) => ({
      quantity: l.cantitate,
      price_data: { currency: "ron", unit_amount: l.pretBani, product_data: { name: l.nume } }, // în bani: 12,50 lei = 1250
    })),
    success_url: `${site}/comanda/${comanda.id}?plata=ok`,
    cancel_url: `${site}/cos`,
    expires_at: Math.floor(comanda.expiraLa.getTime() / 1000), // din comandă, nu Date.now(): vezi mai jos. Cel puțin 30 de minute
  }, { idempotencyKey: `comanda-${comanda.id}` });
  if (!sesiune.url) throw new Error("Stripe nu a întors adresa de plată");
  return sesiune.url;
}
```

Dacă omul se întoarce în coș și apasă din nou, aceeași cheie și **aceiași parametri** întorc aceeași sesiune, deci nu poate plăti de două ori. Un parametru care se schimbă la fiecare apel, cum ar fi `Date.now()`, face ca Stripe să refuze a doua încercare. Dacă omul schimbă coșul, faci o comandă nouă, cu alt id, și o anulezi pe cea veche (`stripe.checkout.sessions.expire`).

Nu trimiți `payment_method_types`: Stripe arată singur metodele pornite în cont.

## Ce evenimente asculți

| Eveniment | Ce faci |
|---|---|
| `checkout.session.completed` | citești sesiunea; dacă `payment_status` nu e `unpaid`, comanda e plătită |
| `checkout.session.async_payment_succeeded` / `_failed` | metode cu confirmare întârziată |
| `checkout.session.expired` | eliberezi stocul rezervat |
| `charge.refunded` | marchezi rambursarea și emiți factura de stornare |
| `charge.dispute.created` | alertă imediată: ai termen de răspuns |
| `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted` | abonamente |

Compari suma și moneda plătite cu cele din comandă. Primirea fără dublură: `references/webhooks.md` din `backend-nextjs`.

## Facturare

- **Chitanța Stripe nu e factură fiscală românească.** Factura o emite un program de facturare cu API: Oblio, SmartBill, FGO sau altul ales cu contabilul.
- Factura se emite dintr-un job care se poate repeta fără dublură: salvezi seria și numărul primite și verifici înainte de reîncercare.
- **e-Factura:** obligatorie între firme. Pentru vânzarea către persoane fizice, Legea 88/2026 a schimbat regulile în vara lui 2026 (sursele găsite dau date diferite, 1 iunie sau 1 iulie: întrebi contabilul). Multe ghiduri online descriu regula veche. Contabilul confirmă ce se aplică firmei.
- **TVA:** cota standard e 21% de la 1 august 2025. Unele produse au cotă redusă. Vânzarea către persoane din alte țări UE poate cere regimul OSS.
- **Prețul afișat** persoanelor fizice include TVA.

## Autentificarea cardului (SCA, 3-D Secure)

Checkout o face singur. O testezi explicit, pentru că omul poate închide fereastra băncii: comanda rămâne `in_asteptare`, iar pagina îi spune ce poate face.

## Rambursări

Banii se întorc pe aceeași cale. La retragerea din contract, termenul legal e de 14 zile de la anunțul clientului, iar rambursarea include livrarea standard. Detalii: `legal-ro`.

## Capcane

- Comandă marcată plătită din pagina de succes: oricine o poate deschide.
- Sume cu virgulă: `19.99 * 100` dă `1998.9999999999998`. Ții totul în bani, ca întregi.
- Chei de test și de producție amestecate: `sk_test_` în dezvoltare, `sk_live_` doar în mediul de producție.
- Pe planul gratuit Cloudflare, termenii interzic colectarea datelor de card prin site. Checkout, găzduit de Stripe, evită problema.

## Verificare

Carduri de test: `4242 4242 4242 4242` (reușită), `4000 0025 0000 3155` (cere 3-D Secure), `4000 0000 0000 9995` (fonduri insuficiente). Treci prin: plată reușită, refuzată, abandonată, webhook dublat, rambursare totală și parțială, contestație (`4000 0000 0000 0259`). Totalul din comandă, Stripe și factură e același.

Documentație: https://docs.stripe.com/checkout/fulfillment · https://docs.stripe.com/testing · https://docs.stripe.com/payments/managed-payments · https://netopia-payments.com · https://www.anaf.ro
