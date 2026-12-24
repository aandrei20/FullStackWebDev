# Webhooks

Un webhook e un POST de la un serviciu. Vine **cel puțin o dată**, uneori de două ori, uneori simultan, uneori în altă ordine.

Cele trei greșeli din multe exemple de pe internet:

1. `select` ca să vezi dacă evenimentul a fost procesat, apoi `insert`: două livrări simultane trec amândouă.
2. Procesezi, apoi salvezi id-ul: dacă procesul moare între ele, lucrul se face de două ori.
3. Răspunzi 200 și lucrezi „în fundal” fără coadă: pe serverless lucrul poate fi oprit.

## Tiparul corect

```sql
create table webhook_evenimente (
  furnizor text not null,
  eveniment_id text not null,
  tip text not null,
  primit_la timestamptz not null default now(),
  primary key (furnizor, eveniment_id)
);
alter table webhook_evenimente enable row level security;
select pgmq.create('webhooks');          -- extensia pgmq: vezi joburi.md
select pgmq.create('webhooks_esuate');
```

`app/api/webhooks/stripe/route.ts`:

```ts
import { sql } from "drizzle-orm";
import type Stripe from "stripe";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { webhookEvenimente } from "@/lib/schema";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const corp = await req.text(); // corpul exact, nu req.json(): semnătura se calculează pe octeți
  const semnatura = req.headers.get("stripe-signature");
  if (!semnatura) return new Response(null, { status: 400 });
  let ev: Stripe.Event;
  try {
    ev = stripe.webhooks.constructEvent(corp, semnatura, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return new Response(null, { status: 400 });
  }
  // Înregistrarea și punerea în coadă reușesc sau pică împreună.
  // La eroare răspunsul e 500 și Stripe încearcă din nou.
  await db.transaction(async (tx) => {
    const nou = await tx.insert(webhookEvenimente)
      .values({ furnizor: "stripe", evenimentId: ev.id, tip: ev.type })
      .onConflictDoNothing().returning({ id: webhookEvenimente.evenimentId });
    if (nou.length === 0) return; // l-am mai primit
    await tx.execute(sql`select pgmq.send('webhooks', ${JSON.stringify({ id: ev.id, tip: ev.type })}::jsonb)`);
  });
  return new Response(null, { status: 200 });
}
```

Consumatorul din coadă are forma din [joburi.md](joburi.md). El **cere starea curentă** din API-ul furnizorului, după id, în loc să se bazeze pe ordinea evenimentelor.

## Reguli

- Semnătura se verifică mereu, cu biblioteca furnizorului. Fără semnătură oferită: secret în antet, comparat cu `timingSafeEqual`.
- Toleranța de timp a semnăturii rămâne cea implicită (5 minute la Stripe). Cu 0 poți primi din nou un mesaj vechi interceptat.
- Rândurile mai vechi de 90 de zile se șterg cu `pg_cron`.
- Ruta nu trece prin verificarea de sesiune din `proxy.ts`.

## Verificare

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
stripe trigger checkout.session.completed
```

Teste obligatorii: semnătură greșită → 400 și niciun rând; același eveniment de două ori → un singur efect; două livrări pornite cu `Promise.all` → un singur efect; baza oprită → 500.

Documentație: https://docs.stripe.com/webhooks · https://docs.stripe.com/webhooks/best-practices
