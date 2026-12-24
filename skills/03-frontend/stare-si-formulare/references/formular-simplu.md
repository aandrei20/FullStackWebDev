# Formular simplu: Server Action și useActionState

Trei fișiere. Merge și fără JavaScript.

`contact/schema.ts`

```ts
import { z } from "zod";

export const Contact = z.object({
  nume: z.string().trim().min(2, { error: "Scrie numele tău." }).max(100),
  email: z.email({ error: "Adresa de email nu pare corectă." }),
  mesaj: z.string().trim().min(10, { error: "Scrie cel puțin 10 caractere." }).max(5000),
});
export type StareContact = {
  ok: boolean;
  mesaj?: string;
  erori?: Partial<Record<keyof z.infer<typeof Contact>, string[]>>;
  valori?: Record<string, string>;
};
```

`contact/actiune.ts`

```ts
"use server";
import { z } from "zod";
import { Contact, type StareContact } from "./schema";

export async function trimiteContact(_stare: StareContact, form: FormData): Promise<StareContact> {
  // Aici, înainte de orice: Turnstile și limitarea cererilor.
  const text = (k: string) => { const v = form.get(k); return typeof v === "string" ? v : ""; };
  const valori = { nume: text("nume"), email: text("email"), mesaj: text("mesaj") };
  const rezultat = Contact.safeParse(valori);
  if (!rezultat.success) {
    return { ok: false, mesaj: "Verifică câmpurile marcate.", erori: z.flattenError(rezultat.error).fieldErrors, valori };
  }
  try {
    await salveaza(rezultat.data);
  } catch (e) {
    console.error("contact: salvarea a eșuat", e instanceof Error ? e.name : "necunoscută"); // nu și mesajul: erorile bazei de date conțin valorile trimise
    return { ok: false, mesaj: "Nu am putut trimite mesajul. Încearcă din nou peste câteva minute.", valori };
  }
  return { ok: true, mesaj: "Am primit mesajul. Îți răspundem în cel mult o zi lucrătoare." };
}

// Înlocuiește cu scrierea în baza ta de date sau cu trimiterea emailului.
async function salveaza(date: z.infer<typeof Contact>) { void date; }
```

`contact/formular.tsx`

```tsx
"use client";
import { useActionState, useEffect, useId, useRef } from "react";
import { trimiteContact } from "./actiune";
import type { StareContact } from "./schema";

const INITIAL: StareContact = { ok: false };

export function FormularContact() {
  const [stare, actiune, lucreaza] = useActionState(trimiteContact, INITIAL);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (stare.erori) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [stare]);
  if (stare.ok) return <p role="status">{stare.mesaj}</p>;
  return (
    <form ref={form} action={actiune} noValidate className="grid gap-4">
      <Camp nume="nume" eticheta="Nume" autoComplete="name" stare={stare} />
      <Camp nume="email" eticheta="Email" type="email" autoComplete="email" stare={stare} />
      <Camp nume="mesaj" eticheta="Mesaj" lung stare={stare} />
      <button type="submit" disabled={lucreaza} className="min-h-11 rounded border px-4 disabled:opacity-60">
        {lucreaza ? "Se trimite…" : "Trimite mesajul"}
      </button>
      <p role="alert">{stare.mesaj}</p>
    </form>
  );
}

function Camp({ nume, eticheta, lung, stare, ...rest }: { nume: "nume" | "email" | "mesaj"; eticheta: string; lung?: boolean; type?: string; autoComplete?: string; stare: StareContact }) {
  const id = useId();
  const eroare = stare.erori?.[nume]?.[0];
  const comune = {
    id, name: nume, required: true, defaultValue: stare.valori?.[nume],
    "aria-invalid": eroare ? true : undefined, "aria-describedby": eroare ? `${id}-e` : undefined,
    className: "w-full rounded border p-3 text-base",
  };
  return (
    <div>
      <label htmlFor={id}>{eticheta}</label>
      {lung ? <textarea rows={5} {...comune} /> : <input {...rest} {...comune} />}
      {eroare && <p id={`${id}-e`} className="text-red-700">{eroare}</p>}
    </div>
  );
}
```
