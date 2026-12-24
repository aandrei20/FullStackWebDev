# Apeluri către alte servicii

Orice serviciu extern va fi, la un moment dat, lent, oprit sau va răspunde altfel decât scrie în documentație.

`lib/cere.ts`

```ts
import "server-only";
import type { z } from "zod";

export class EroareServiciu extends Error {
  constructor(public serviciu: string, public stare: number | "timp" | "retea" | "format") { super(`${serviciu}: ${stare}`); }
}
const pauza = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Optiuni<T extends z.ZodType> = Omit<RequestInit, "signal"> & {
  serviciu: string; schema: T; timpMs?: number;
  /** Doar pentru operații care dau același rezultat dacă se repetă (GET sau cu cheie de idempotență). */
  incercari?: number;
};

export async function cere<T extends z.ZodType>(url: string, { serviciu, schema, timpMs = 8000, incercari = 1, ...init }: Optiuni<T>): Promise<z.infer<T>> {
  for (let i = 1; ; i++) {
    let eroare: EroareServiciu;
    let asteapta = 300 * 2 ** (i - 1) * (0.5 + Math.random()); // pauză crescătoare, cu variație
    try {
      const r = await fetch(url, { ...init, redirect: init.redirect ?? "error", signal: AbortSignal.timeout(timpMs) });
      if (r.ok) {
        const corp = schema.safeParse(await r.json().catch(() => undefined));
        if (corp.success) return corp.data;
        throw new EroareServiciu(serviciu, "format");
      }
      eroare = new EroareServiciu(serviciu, r.status);
      if (r.status !== 429 && r.status < 500) throw eroare; // greșeala e la noi: nu ajută să repetăm
      asteapta = Math.max(asteapta, Math.min(Number(r.headers.get("retry-after")) * 1000 || 0, 10_000));
    } catch (e) {
      if (e instanceof EroareServiciu) throw e;
      eroare = new EroareServiciu(serviciu, (e as Error).name === "TimeoutError" ? "timp" : "retea");
    }
    if (i >= incercari) throw eroare;
    await pauza(asteapta);
  }
}
```

Folosire:

```ts
const Curs = z.object({ rates: z.record(z.string(), z.number()) });
const curs = await cere("https://api.exemplu.ro/curs", { serviciu: "curs", schema: Curs, incercari: 3 });
```

## Reguli

- Apelul se face de pe server. O cheie ajunsă în browser e publică.
- În loguri: serviciul, starea, durata. Nu corpul răspunsului și nu antetele.
- Dacă serviciul lipsește, pagina merge mai departe: ultima valoare știută, cu ora ei, sau un mesaj clar.
- **Adresă dată de utilizator** (previzualizare de link, import de imagine): doar `https`, listă de domenii permise, fără redirecționări. Altfel serverul poate fi trimis spre rețeaua internă (SSRF). Listele de adrese interzise se ocolesc prin DNS.

## Adrese și hărți

Geocodare gratuită cu Nominatim: cel mult o cerere pe secundă, antet `User-Agent` cu numele aplicației, rezultate salvate. **Completarea automată în timp ce omul scrie e interzisă** de regulile lor. Harta: `maplibre`.

## Verificare

Teste cu un server fals care răspunde 500, 429 cu `retry-after`, JSON stricat și deloc. Aplicația nu rămâne blocată și arată un mesaj util.

Documentație: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html · https://operations.osmfoundation.org/policies/nominatim/
