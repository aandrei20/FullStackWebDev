---
name: backend-nextjs
description: "Backend în Next.js: Server Actions, Route Handlers, joburi, căutare Postgres, cache, API-uri externe, webhooks idempotente."
---

# Backend în Next.js

Pentru Next.js 16. Pe un proiect existent respecți structura lui. Documentația exactă a versiunii instalate e în `node_modules/next/dist/docs/`.

## Ce citești când

| Subiect | Fișier |
|---|---|
| conturi, login cu Google, sesiuni, timp real | [references/conturi-si-timp-real.md](references/conturi-si-timp-real.md) |
| joburi în fundal, cozi, programări | [references/joburi.md](references/joburi.md) |
| webhooks fără dublă procesare | [references/webhooks.md](references/webhooks.md) |
| căutare în română, cu diacritice | [references/cautare.md](references/cautare.md) |
| cache și reîmprospătare | [references/cache.md](references/cache.md) |
| apeluri către alte servicii | [references/api-externe.md](references/api-externe.md) |

Schema bazei: `design-postgres-tables`. Forma API-ului: `api-and-interface-design`. RLS și fișiere: `supabase`. Exemplele de aici sunt pe Supabase; pe Firebase rămân ordinea și regulile, iar sesiunea și fișierele vin din `firebase`.

## Server Action sau Route Handler

- **Server Action:** formulare și butoane din propria aplicație.
- **Route Handler** (`route.ts`): webhooks, aplicații mobile, API public, descărcări, `GET` cu TanStack Query.
- **Nici una:** citirea datelor pentru o pagină se face direct în Server Component.

## Ordinea obligatorie

Orice Server Action și orice Route Handler face, în ordinea asta: **cine ești → ce ai trimis → ai voie pe resursa asta → acțiunea → răspuns minim.**

O Server Action e o adresă publică. Verificarea din pagină sau din `proxy.ts` nu o apără.

`date/sesiune.ts`

```ts
import "server-only";
import { cache } from "react";
import { creeazaClientSupabase } from "@/lib/supabase/server";

export type Utilizator = { id: string; rol: "client" | "admin" };

/** Verifică semnătura tokenului. Pe server nu folosim getSession(): citește cookie-ul fără să-l verifice. */
export const utilizatorCurent = cache(async (): Promise<Utilizator | null> => {
  const supabase = await creeazaClientSupabase();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data) return null;
  // Rolul vine din app_metadata (îl scrie doar serverul), niciodată din user_metadata (îl schimbă omul).
  return { id: data.claims.sub, rol: data.claims.app_metadata?.rol === "admin" ? "admin" : "client" };
});
```

`date/comenzi.ts`

```ts
import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { comenzi } from "@/lib/schema";
import type { Utilizator } from "./sesiune";

/** Întoarce doar ce are voie să vadă utilizatorul și doar câmpurile necesare. */
export async function comandaMea(u: Utilizator, id: string) {
  const [c] = await db.select({ id: comenzi.id, stare: comenzi.stare, totalBani: comenzi.totalBani })
    .from(comenzi).where(and(eq(comenzi.id, id), eq(comenzi.utilizatorId, u.id))).limit(1);
  return c ?? null; // „nu există” și „nu e a ta” arată la fel din afară
}

export async function anuleaza(u: Utilizator, id: string) {
  const randuri = await db.update(comenzi).set({ stare: "anulata" })
    .where(and(eq(comenzi.id, id), eq(comenzi.utilizatorId, u.id), eq(comenzi.stare, "noua")))
    .returning({ id: comenzi.id });
  return randuri.length === 1; // condiția de stare e în UPDATE, deci două cereri simultane nu trec amândouă
}
```

`comenzi/actiuni.ts`

```ts
"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { anuleaza } from "@/date/comenzi";
import { utilizatorCurent } from "@/date/sesiune";
import { pentruLog } from "@/lib/jurnal";

export type Rezultat = { ok: true } | { ok: false; mesaj: string };

export async function anuleazaComanda(idBrut: unknown): Promise<Rezultat> {
  const u = await utilizatorCurent();
  if (!u) return { ok: false, mesaj: "Intră în cont ca să continui." };
  const id = z.uuid().safeParse(idBrut);
  if (!id.success) return { ok: false, mesaj: "Comanda nu a fost găsită." };
  try {
    if (!(await anuleaza(u, id.data))) return { ok: false, mesaj: "Comanda nu mai poate fi anulată." };
  } catch (e) {
    console.error("anuleazaComanda", { comanda: id.data, eroare: pentruLog(e) });
    return { ok: false, mesaj: "Ceva nu a mers. Încearcă din nou." };
  }
  revalidatePath("/comenzi");
  return { ok: true };
}
```

`lib/jurnal.ts`

```ts
/** Mesajul unei erori Drizzle cuprinde interogarea și valorile trimise: nume, email, telefon. În log ajung doar numele și codul. */
export function pentruLog(e: unknown) {
  if (!(e instanceof Error)) return "necunoscută";
  const cod = (e as { code?: unknown }).code ?? (e.cause as { code?: unknown } | undefined)?.code;
  return typeof cod === "string" ? `${e.name} ${cod}` : e.name;
}
```

## Reguli

1. **Drizzle cu o conexiune directă trece peste RLS.** Proprietarul se verifică în fiecare interogare, ca mai sus. RLS rămâne pornit pe toate tabelele, ca plasă de siguranță, iar Data API se oprește dacă nu îl folosești.
2. **Tot accesul la date** trece prin fișiere cu `import "server-only"`. Componentele nu importă `db`.
3. **Secretele se citesc într-un singur loc**, validate la pornire. `NEXT_PUBLIC_` doar pentru ce poate vedea oricine.
4. **Preț, rol, id de utilizator, reducere:** nu le iei niciodată din ce trimite browserul.
5. **Erorile** au un singur format, fără detalii interne. În loguri nu intră parole, tokenuri, emailuri, nici `e.message` de la baza de date: conține valorile trimise. Nici erorile lăsate să treacă mai sus: pe acelea le scrie Next.js în log, cu tot cu mesaj.
6. **Limitare de cereri** la login, formulare publice, trimitere de email și orice costă bani: `upstash-ratelimit-js`.
7. **Banii sunt numere întregi**, în bani, nu în lei cu virgulă.

Validarea variabilelor de mediu:

`lib/env.ts`

```ts
import "server-only";
import { z } from "zod";
export const env = z.object({
  DATABASE_URL: z.url(),
  STRIPE_SECRET_KEY: z.string().min(1),
  STRIPE_WEBHOOK_SECRET: z.string().min(1),
  SECRET_CRON: z.string().min(32),
}).parse(process.env); // lipsește una: aplicația nu pornește, în loc să pice la primul client
```

## Ce e vechi în ghidurile de pe internet

| Vechi | Next.js 16 |
|---|---|
| `middleware.ts` | `proxy.ts`, cu funcția `proxy`, pe Node. Doar pentru redirecționări și cookie-uri, nu ca singură apărare |
| `params.id`, `cookies().get()` | `(await params).id`, `(await cookies()).get()` |
| pagini puse singure în cache | `cacheComponents`: nimic nu intră în cache fără `"use cache"` |
| `revalidateTag("x")` | `revalidateTag("x", "max")` sau `updateTag("x")` |
| `next lint` | `eslint` direct |
| API Routes în `pages/api` | `app/**/route.ts` |

## Capcane

- **Documentația Drizzle arată versiunea 1**, dar `npm install drizzle-orm` aduce 0.45. RLS se pornește cu `.enableRLS()`, nu cu `pgTable.withRLS()`.
- **Exemplul Drizzle și Supabase cu `sql.raw`** pune conținutul tokenului direct în SQL. Tokenul poate conține text ales de utilizator. Folosești parametri.
- **Poolerul în mod tranzacție** (portul 6543) cere `postgres(url, { prepare: false })`.
- **`redirect()` într-un `try`** e prins de `catch`: îl chemi după bloc.
- **`useActionState` pierde formularul când cade rețeaua:** cererea întreruptă aruncă o eroare și toată pagina e înlocuită. Soluția e în `stare-si-formulare`, „Când cade internetul”.
- **Safari ignoră un cookie `Secure` pe `http://localhost`**, deci loginul local pare stricat. `secure` se oprește doar pentru `localhost`, calculat din adresa site-ului; pe orice altă adresă rămâne `true`, iar aplicația refuză să pornească dacă adresa publică nu e `https`.
- **Serverul local se leagă de `localhost`** (`next dev -H localhost -p 3000`), pe portul din adresa site-ului. Altfel ascultă pe toată rețeaua, iar linkurile din emailuri și verificarea originii duc în altă parte.
- **next-intl cu `127.0.0.1`** dă buclă de redirecționări când serverul e legat de `localhost`: în teste și linkuri folosești același nume peste tot.
- **Emailurile implicite din Supabase Auth** sunt câteva pe oră, doar către echipă. Înainte de lansare pui SMTP propriu, vezi `resend`.

## Verificare

1. Doi utilizatori, A și B: B cere, modifică și șterge resursa lui A, cu id-ul corect. Primește „nu a fost găsită” de fiecare dată.
2. Fiecare acțiune chemată fără sesiune, cu tipuri greșite și cu un câmp în plus.
3. Două cereri identice trimise simultan: un singur efect.
4. `git grep -n --untracked "getSession()" -- "*.ts" "*.tsx"` nu găsește nimic în codul de server.
5. `npm run build`, apoi cauți secretele în `.next/static`: nu apar.
6. Testele se scriu cu `write-tests`, auditul se face cu `/backend-audit`.

Documentație: https://nextjs.org/docs/app/guides/data-security · https://nextjs.org/docs/app/getting-started/proxy · https://supabase.com/docs/guides/auth/server-side/nextjs · https://orm.drizzle.team/docs/overview · https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
