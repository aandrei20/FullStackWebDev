# Joburi în fundal

| Lucrul… | Unealta |
|---|---|
| se poate pierde fără urmări (statistică, încălzirea cache-ului) | `after()` din `next/server` |
| trebuie făcut sigur (email de comandă, factură) | coadă în Postgres cu `pgmq` și `pg_cron` |
| are mulți pași, durează minute sau zile, așteaptă oameni | Workflow SDK (https://useworkflow.dev) |
| rulează la oră fixă | `pg_cron` în Supabase sau cron-ul hostingului |

`after()` nu reîncearcă. Dacă procesul moare, lucrul e pierdut. Nu pui acolo emailul de confirmare.

## Coadă în Postgres

Avantajul: scrii comanda și mesajul în **aceeași tranzacție**. Ori există amândouă, ori niciuna.

```sql
create extension if not exists pgmq;
create extension if not exists pg_cron;
create extension if not exists pg_net;
select pgmq.create('emailuri');
select pgmq.create('emailuri_esuate');
```

```ts
await db.transaction(async (tx) => {
  const [c] = await tx.insert(comenzi).values(date).returning({ id: comenzi.id });
  await tx.execute(sql`select pgmq.send('emailuri', ${JSON.stringify({ tip: "comanda_noua", comanda: c!.id })}::jsonb)`);
});
```

Consumatorul, `app/api/joburi/emailuri/route.ts`:

```ts
import { timingSafeEqual } from "node:crypto";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { trimiteEmailComanda } from "@/date/emailuri";

export const maxDuration = 60;
const INCERCARI = 5;
const Mesaj = z.object({ msg_id: z.coerce.string(), read_ct: z.coerce.number(), message: z.object({ tip: z.literal("comanda_noua"), comanda: z.uuid() }) });

function autorizat(req: Request) {
  const primit = Buffer.from(req.headers.get("authorization") ?? ""), corect = Buffer.from(`Bearer ${env.SECRET_CRON}`);
  return primit.length === corect.length && timingSafeEqual(primit, corect);
}

export async function POST(req: Request) {
  if (!autorizat(req)) return new Response(null, { status: 401 });
  // mesajele citite devin invizibile 120 de secunde; dacă procesul moare, reapar singure
  const randuri = await db.execute(sql`select msg_id, read_ct, message from pgmq.read('emailuri', 120, 10)`);
  let facute = 0;
  for (const rand of randuri) {
    const m = Mesaj.safeParse(rand);
    const id = String(rand.msg_id);
    if (!m.success || m.data.read_ct > INCERCARI) {
      await db.transaction(async (tx) => {
        await tx.execute(sql`select pgmq.send('emailuri_esuate', ${JSON.stringify(rand.message)}::jsonb)`);
        await tx.execute(sql`select pgmq.archive('emailuri', ${id}::bigint)`);
      });
      console.error("job eșuat definitiv", { id });
      continue;
    }
    try {
      // cheia de idempotență: dacă mesajul se repetă, furnizorul nu trimite al doilea email
      await trimiteEmailComanda(m.data.message.comanda, { idempotencyKey: `comanda-noua/${m.data.message.comanda}` });
      await db.execute(sql`select pgmq.archive('emailuri', ${id}::bigint)`);
      facute++;
    } catch (e) {
      console.error("job de reîncercat", { id, eroare: pentruLog(e) }); // lib/jurnal.ts, din SKILL.md: mesajul poate conține date personale
    }
  }
  return Response.json({ facute });
}
```

Pornirea din minut în minut, cu secretul ținut în Vault, nu în textul programării:

```sql
select cron.schedule('emailuri', '* * * * *', $$
  select net.http_post(
    url := 'https://siteul-tau.ro/api/joburi/emailuri',
    headers := jsonb_build_object('Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'secret_cron')),
    timeout_milliseconds := 55000)
$$);
```

## Reguli

- **Fiecare mesaj poate veni de două ori.** Lucrul trebuie să dea același rezultat și a doua oară.
- **Timpul de invizibilitate** e mai lung decât cea mai lungă prelucrare a unui lot.
- **Cozile nu se expun** prin Data API.
- **Te uiți la coada de eșuate**: o alertă când are peste zero mesaje.

## Verificare

Oprești procesul la mijlocul prelucrării: mesajul se reia. Trimiți același mesaj de două ori: pleacă un singur email. Pui un mesaj stricat: ajunge în coada de eșuate, iar restul merg mai departe.

Documentație: https://supabase.com/docs/guides/queues · https://supabase.com/docs/guides/cron · https://nextjs.org/docs/app/api-reference/functions/after · https://resend.com/docs/dashboard/emails/idempotency-keys
