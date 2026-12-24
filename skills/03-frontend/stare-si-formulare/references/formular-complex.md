# Formular complex: React Hook Form și Zod

Listă care crește, validare la ieșirea din câmp, erori venite de la server. Aceeași schemă rulează și pe server.

```tsx
"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

export const Oferta = z.object({
  client: z.string().trim().min(2, { error: "Scrie numele clientului." }),
  linii: z.array(z.object({
    denumire: z.string().trim().min(1, { error: "Scrie denumirea." }),
    cantitate: z.coerce.number<number>().int({ error: "Doar numere întregi." }).min(1, { error: "Cel puțin 1." }),
  })).min(1, { error: "Adaugă cel puțin o linie." }),
});
type Oferta = z.infer<typeof Oferta>;
type Raspuns = { ok: true } | { ok: false; camp?: keyof Oferta; mesaj: string };

export function FormularOferta({ salveaza }: { salveaza: (o: Oferta) => Promise<Raspuns> }) {
  const [seSalveaza, porneste] = useTransition();
  const [gata, setGata] = useState(false);
  const { register, control, handleSubmit, setError, formState: { errors } } = useForm<Oferta>({
    resolver: zodResolver(Oferta),
    mode: "onTouched",
    defaultValues: { client: "", linii: [{ denumire: "", cantitate: 1 }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "linii" });
  const linii = useWatch({ control, name: "linii" });
  const total = linii.reduce((s, l) => s + (Number(l.cantitate) || 0), 0); // calculat, nu ținut în stare

  const trimite = handleSubmit((date) => porneste(async () => {
    const r = await salveaza(date);
    if (r.ok) setGata(true);
    else setError(r.camp ?? "root", { message: r.mesaj }, { shouldFocus: true });
  }));

  if (gata) return <p role="status">Oferta a fost salvată.</p>;
  return (
    <form onSubmit={trimite} noValidate className="grid gap-4">
      <label className="grid gap-1">Client
        <input {...register("client")} aria-invalid={!!errors.client} aria-describedby="e-client" className="rounded border p-3 text-base" />
      </label>
      <p id="e-client" className="text-red-700">{errors.client?.message}</p>
      {fields.map((f, i) => (
        <fieldset key={f.id} className="grid gap-2 rounded border p-3">
          <legend>Linia {i + 1}</legend>
          <input {...register(`linii.${i}.denumire`)} aria-label="Denumire" aria-invalid={!!errors.linii?.[i]?.denumire} className="rounded border p-3 text-base" />
          <input {...register(`linii.${i}.cantitate`)} type="number" inputMode="numeric" min={1} aria-label="Cantitate" aria-invalid={!!errors.linii?.[i]?.cantitate} className="rounded border p-3 text-base" />
          <p className="text-red-700">{errors.linii?.[i]?.denumire?.message ?? errors.linii?.[i]?.cantitate?.message}</p>
          <button type="button" onClick={() => remove(i)} className="min-h-11">Șterge linia {i + 1}</button>
        </fieldset>
      ))}
      <button type="button" onClick={() => append({ denumire: "", cantitate: 1 })} className="min-h-11 rounded border">Adaugă linie</button>
      <p>Bucăți în total: {total}</p>
      <p role="alert" className="text-red-700">{errors.linii?.root?.message ?? errors.linii?.message ?? errors.root?.message}</p>
      <button type="submit" disabled={seSalveaza} className="min-h-11 rounded border">{seSalveaza ? "Se salvează…" : "Salvează oferta"}</button>
    </form>
  );
}
```

Cheia din listă e `f.id`, nu indexul: altfel, la ștergere, valorile sar la vecin.
