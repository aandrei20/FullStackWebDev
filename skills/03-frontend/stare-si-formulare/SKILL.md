---
name: stare-si-formulare
description: "Stare și formulare în React: URL, server, client, Zustand; react-hook-form + Zod, Server Actions, erori accesibile."
---

# Stare și formulare

O singură întrebare: **unde stă valoarea asta?** Te oprești la primul rând care se potrivește.

| # | Valoarea… | Unde stă | Unealta |
|---|---|---|---|
| 1 | se poate calcula din altele | nicăieri, o calculezi la randare | o constantă |
| 2 | vine din baza de date și se citește o dată | Server Component | `await` în componentă |
| 3 | ar trebui să apară într-un link trimis cuiva (filtre, pagină, tab) | URL | `nuqs` sau `searchParams` |
| 4 | contează într-o componentă și copiii ei | local | `useState`, `useReducer` |
| 5 | vine de la server și trăiește în browser (reîmprospătare, derulare infinită, actualizare optimistă) | cache de cereri | TanStack Query |
| 6 | e citită din locuri îndepărtate și se schimbă des (coș, editor) | stor global | Zustand |

Tema și limba nu au nevoie de Zustand: ajunge un Context.

## Formulare: care variantă

- **Câteva câmpuri** (contact, login, newsletter): `<form action>` cu `useActionState`. Merge și înainte să se încarce JavaScript. Cod complet: [references/formular-simplu.md](references/formular-simplu.md).
- **Pași multipli, liste care cresc, validare în timp ce scrii:** React Hook Form cu aceeași schemă Zod. Cod complet: [references/formular-complex.md](references/formular-complex.md).

În ambele cazuri serverul validează din nou și verifică drepturile. O Server Action e o adresă publică: oricine o poate apela direct, fără formularul tău.

## Lista unui formular corect

- [ ] Fiecare câmp are `<label>` legat; `placeholder` nu ține loc de etichetă.
- [ ] `type`, `inputMode` și `autoComplete` potrivite (`email`, `tel`, `one-time-code`, `street-address`).
- [ ] Eroarea stă lângă câmp, legată cu `aria-describedby`, iar câmpul are `aria-invalid`.
- [ ] La trimitere cu erori, focusul merge pe primul câmp greșit.
- [ ] Butonul arată că lucrează și nu trimite de două ori.
- [ ] La eroare, ce a scris omul rămâne în câmpuri.
- [ ] Textul din câmpuri are cel puțin 16 px, altfel Safari pe iPhone mărește pagina.
- [ ] Lipirea parolei e permisă.
- [ ] Formularele publice au protecție: `turnstile-spin` și `upstash-ratelimit-js`.

## Zustand

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";

type Cos = { linii: Record<string, number>; adauga: (id: string) => void; goleste: () => void };
export const useCos = create<Cos>()(persist((set) => ({
  linii: {},
  adauga: (id) => set((s) => ({ linii: { ...s.linii, [id]: (s.linii[id] ?? 0) + 1 } })),
  goleste: () => set({ linii: {} }),
}), { name: "cos", version: 1 }));

export const useNrProduse = () => useCos((s) => Object.values(s.linii).reduce((a, b) => a + b, 0));
export const useIduri = () => useCos(useShallow((s) => Object.keys(s.linii)));
```

- **Un selector care întoarce mereu un obiect nou** intră în buclă în Zustand 5. Folosești `useShallow`.
- **Storul global nu se scrie pe server**: e comun tuturor cererilor, deci datele unui utilizator ajung la altul. Dacă starea inițială depinde de utilizator, creezi storul în componentă și îl dai prin Context.
- **`persist` citește `localStorage` doar în browser.** Numărul din coș poate diferi de HTML-ul de pe server: arăți cifra după montare.
- **În coș ții doar id-uri și cantități.** Prețul vine de pe server la fiecare afișare.

## TanStack Query

- Pe server, un `QueryClient` nou la fiecare cerere. În browser, unul singur.
- `staleTime` peste 0 când datele vin gata de pe server, altfel se cer din nou imediat.
- `queryFn` apelează un Route Handler, nu o Server Action: acțiunile rulează una după alta.
- După o scriere: `queryClient.invalidateQueries({ queryKey: ["comenzi"] })`.

## Zod 4: ce s-a schimbat

`z.email()`, `z.uuid()`, `z.url()` în loc de `z.string().email()`. `error` în loc de `message`. `z.flattenError(e)` în loc de `e.flatten()`. `z.strictObject()` în loc de `.strict()`. `z.record()` cere și tipul cheii.

## Capcane

- **`useEffect` care copiază props în stare** sau calculează o valoare: o calculezi direct la randare.
- **`watch()` din React Hook Form** nu merge cu React Compiler. Folosești `useWatch`.
- **`defaultValues` lipsă** la un câmp: React trece din necontrolat în controlat și avertizează.
- **React golește formularul după o Server Action.** Întorci valorile în stare și le pui în `defaultValue`.
- **Mesajul de eroare al bazei de date arătat utilizatorului.** Spui ce poate face omul; detaliul merge în loguri.

## Verificare

1. Trimiți formularul gol, cu date greșite și cu date corecte, doar de la tastatură.
2. Trimiți cu JavaScript oprit (varianta simplă trebuie să meargă).
3. Dai dublu clic pe buton: apare o singură înregistrare.
4. Chemi acțiunea direct, fără sesiune: primești refuz, nu date.
5. Reîncarci pagina cu filtre în URL: starea e aceeași.

Documentație: https://nextjs.org/docs/app/guides/forms · https://react-hook-form.com/docs · https://zod.dev/v4/changelog · https://zustand.docs.pmnd.rs/learn/guides/nextjs · https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr · https://nuqs.dev
