# Conturi, login social și timp real

Cu Supabase și `@supabase/ssr`. Regulile de acces (RLS) și fișierele sunt în skill-ul `supabase`. Verificarea utilizatorului în cod: `utilizatorCurent()` din [SKILL.md](../SKILL.md).

```bash
npm install @supabase/supabase-js @supabase/ssr
```

## Clienții

`lib/supabase/server.ts`, câte unul nou la fiecare cerere:

```ts
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function creeazaClientSupabase() {
  const cutie = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => cutie.getAll(),
      setAll(lista) {
        try { for (const { name, value, options } of lista) cutie.set(name, value, options); }
        catch { /* din Server Components nu se pot scrie cookie-uri; le reînnoiește proxy.ts */ }
      },
    },
  });
}
```

`lib/supabase/browser.ts`

```ts
import { createBrowserClient } from "@supabase/ssr";

export const clientBrowser = () =>
  createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
```

`proxy.ts`, lângă folderul `app`. Doar reînnoiește sesiunea; **nu e o protecție**. La Next.js 15 fișierul se numește `middleware.ts`.

```ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(cerere: NextRequest) {
  let raspuns = NextResponse.next({ request: cerere });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => cerere.cookies.getAll(),
      setAll(lista, antete) {
        for (const { name, value } of lista) cerere.cookies.set(name, value);
        raspuns = NextResponse.next({ request: cerere });
        for (const { name, value, options } of lista) raspuns.cookies.set(name, value, options);
        // fără aceste antete un CDN poate păstra răspunsul și da sesiunea altcuiva
        for (const [nume, valoare] of Object.entries(antete)) raspuns.headers.set(nume, valoare);
      },
    },
  });
  await supabase.auth.getClaims(); // imediat după creare: între ele nu pui alt cod
  return raspuns; // exact acesta; altul nou pierde cookie-urile reînnoite
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|api/webhooks|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"] };
```

## Email și parolă

`cont/actiuni.ts`

```ts
"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { creeazaClientSupabase } from "@/lib/supabase/server";

const Date = z.object({ email: z.email().max(254), parola: z.string().min(12).max(72) });
export type Stare = { mesaj: string } | null;

export async function creeazaCont(_: Stare, f: FormData): Promise<Stare> {
  const d = Date.safeParse(Object.fromEntries(f));
  if (!d.success) return { mesaj: "Scrie un email valid și o parolă de cel puțin 12 caractere." };
  const supabase = await creeazaClientSupabase();
  const { error } = await supabase.auth.signUp({ email: d.data.email, password: d.data.parola });
  if (error) console.error("signUp", { cod: error.code });
  // același mesaj și când contul există deja: altfel afli cine are cont
  return { mesaj: "Dacă adresa e corectă, ai primit un email de confirmare." };
}

export async function intra(_: Stare, f: FormData): Promise<Stare> {
  const d = z.object({ email: z.email(), parola: z.string().min(1).max(72) }).safeParse(Object.fromEntries(f));
  const supabase = await creeazaClientSupabase();
  const gresit = { mesaj: "Email sau parolă greșită." };
  if (!d.success) return gresit;
  const { error } = await supabase.auth.signInWithPassword({ email: d.data.email, password: d.data.parola });
  if (error) return error.code === "email_not_confirmed" ? { mesaj: "Confirmă întâi adresa, din emailul primit." } : gresit;
  redirect("/cont");
}

export async function iese() {
  const supabase = await creeazaClientSupabase();
  await supabase.auth.signOut();
  redirect("/");
}
```

Înainte de `signInWithPassword` și `signUp` pui limita de încercări (`upstash-ratelimit-js`).

**Resetarea:** `resetPasswordForEmail(email, { redirectTo: `${site}/cont/parola-noua` })`, cu același răspuns indiferent dacă adresa există. Pe pagina de parolă nouă, după confirmarea linkului: `updateUser({ password })`.

## Întoarcerea pe site: linkuri din email și login social

`lib/adresa-sigura.ts`

```ts
/** Acceptă doar adrese de pe site-ul nostru. „//rau.ro” și „/\rau.ro” încep cu „/”, dar duc în altă parte. */
export function adresaSigura(brut: string | null, origine: string) {
  const tinta = URL.parse(brut ?? "/", origine);
  return tinta && tinta.origin === origine && !tinta.pathname.startsWith("//") ? tinta.pathname + tinta.search : "/";
}

/** În spatele unui proxy, adresa din cerere poate fi internă. `.origin` scoate și bara de la final. */
export function origineSite(url: URL) {
  return new URL(process.env.NEXT_PUBLIC_SITE_URL || url.origin).origin;
}
```

`origineSite` alege adresa publică. Pe server pui `NEXT_PUBLIC_SITE_URL=https://domeniul-tau.ro` în producție; în dezvoltare lipsește și se folosește `localhost`.

`app/auth/callback/route.ts`, pentru Google, GitHub și ceilalți:

```ts
import { NextResponse } from "next/server";
import { adresaSigura, origineSite } from "@/lib/adresa-sigura";
import { creeazaClientSupabase } from "@/lib/supabase/server";

export async function GET(cerere: Request) {
  const url = new URL(cerere.url);
  const origine = origineSite(url);
  const cod = url.searchParams.get("code");
  if (cod) {
    const supabase = await creeazaClientSupabase();
    const { error } = await supabase.auth.exchangeCodeForSession(cod);
    if (!error) return NextResponse.redirect(origine + adresaSigura(url.searchParams.get("next"), origine));
  }
  return NextResponse.redirect(`${origine}/intra?eroare=conectare`);
}
```

`app/auth/confirm/route.ts`, pentru confirmarea adresei și resetare:

```ts
import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { adresaSigura, origineSite } from "@/lib/adresa-sigura";
import { creeazaClientSupabase } from "@/lib/supabase/server";

export async function GET(cerere: Request) {
  const url = new URL(cerere.url);
  const origine = origineSite(url);
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  if (token_hash && type) {
    const supabase = await creeazaClientSupabase();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return NextResponse.redirect(origine + adresaSigura(url.searchParams.get("next"), origine));
  }
  return NextResponse.redirect(`${origine}/intra?eroare=link`);
}
```

În șabloanele de email din Supabase linkul devine `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next={{ .RedirectTo }}`. La resetare, `type=recovery`.

## Butonul „Continuă cu Google”

`cont/buton-google.tsx`

```tsx
"use client";
import { useState } from "react";
import { clientBrowser } from "@/lib/supabase/browser";

export function ButonGoogle({ next = "/cont" }: { next?: string }) {
  const [asteapta, setAsteapta] = useState(false);
  async function porneste() {
    setAsteapta(true);
    const { error } = await clientBrowser().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    if (error) setAsteapta(false); // la reușită browserul pleacă spre Google
  }
  return <button type="button" onClick={porneste} disabled={asteapta}>{asteapta ? "Se deschide Google…" : "Continuă cu Google"}</button>;
}
```

Trei adrese care trebuie să se potrivească:

| Unde | Ce pui |
|---|---|
| Google Cloud, Authorized redirect URIs | adresa `https://<proiect>.supabase.co/auth/v1/callback`, copiată din Supabase |
| Supabase, URL Configuration, Site URL | adresa publică a site-ului |
| Supabase, Redirect URLs | `http://localhost:3000/**`, pentru dezvoltare. Supabase compară adresa întreagă, cu tot cu `?next=…`, deci una exactă nu s-ar potrivi. Adresele de pe domeniul din Site URL sunt acceptate oricum |

Rolul de admin nu se dă niciodată după domeniul emailului primit de la Google.

## Timp real

`Broadcast` din baza de date e varianta recomandată de Supabase: scalează și respectă drepturile. `Postgres Changes` e mai simplu, bun pentru prototip.

```sql
-- fiecare utilizator primește doar mesajele despre comenzile lui
create policy "canalul propriu" on realtime.messages for select to authenticated
using ((select realtime.topic()) = 'comenzi:' || (select auth.uid())::text);

create function anunta_comanda() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform realtime.broadcast_changes('comenzi:' || coalesce(new.utilizator_id, old.utilizator_id)::text,
    tg_op, tg_op, tg_table_name, tg_table_schema, new, old);
  return null;
end $$;

create trigger comenzi_anunta after insert or update or delete on comenzi
for each row execute function anunta_comanda();
```

`comenzi/asculta.tsx`

```tsx
"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { clientBrowser } from "@/lib/supabase/browser";

/** Când se schimbă ceva, reîncarcă datele de pe server. Sursa adevărului rămâne serverul, nu mesajul. */
export function AscultaComenzile({ utilizator }: { utilizator: string }) {
  const router = useRouter();
  useEffect(() => {
    const supabase = clientBrowser();
    let oprit = false;
    let ceas: ReturnType<typeof setTimeout> | undefined;
    const canal = supabase.channel(`comenzi:${utilizator}`, { config: { private: true } })
      .on("broadcast", { event: "*" }, () => { clearTimeout(ceas); ceas = setTimeout(() => router.refresh(), 200); });
    void supabase.realtime.setAuth().then(() => {
      if (oprit) return;
      canal.subscribe((stare) => { if (stare === "SUBSCRIBED") router.refresh(); }); // recuperează ce s-a pierdut cât a fost deconectat
    });
    return () => { oprit = true; clearTimeout(ceas); void supabase.removeChannel(canal); };
  }, [router, utilizator]);
  return null;
}
```

## Capcane

- `getSession()` pe server: citește cookie-ul fără să îl verifice. Folosești `getClaims()`.
- Client Supabase ținut într-o variabilă globală pe server: amestecă sesiunile între oameni.
- `next` acceptat dacă „începe cu /”: `//rau.ro` trece.
- Cheia `secret` într-o variabilă `NEXT_PUBLIC_`: oricine citește toată baza.
- Mesaje diferite la login pentru „nu există contul” și „parolă greșită”.
- Trigger de timp real fără politică pe `realtime.messages`: canalul privat nu primește nimic.

## Verificare

1. Cont nou, confirmare, ieșire, parolă greșită, resetare, login cu Google.
2. `/auth/callback?code=x&next=//example.com` nu te scoate de pe site.
3. Două conturi în două browsere: modificarea comenzii lui A nu ajunge la B.
4. Oprești internetul un minut și îl pornești: lista e la zi.

Documentație: https://supabase.com/docs/guides/auth/server-side/creating-a-client · https://supabase.com/docs/guides/auth/social-login/auth-google · https://supabase.com/docs/guides/auth/redirect-urls · https://supabase.com/docs/guides/realtime/subscribing-to-database-changes
