---
name: typescript-tailwind
description: "TypeScript strict și Tailwind v4: tipuri la granițe, tsconfig, tokeni @theme, variante, greșeli frecvente."
---

# TypeScript și Tailwind

Citești întâi `package.json`: regulile de mai jos sunt pentru TypeScript 6 sau 7 și Tailwind 4. Pe un proiect mai vechi respecți ce are și nu migrezi fără cerere.

## Proiect nou

În folderul site-ului, al cărui nume are doar litere mici, cifre și cratime:

```bash
npx create-next-app@latest . --yes
```

`--yes` alege TypeScript, ESLint, Tailwind și App Router. Comanda **refuză** un folder în care găsește fișiere străine, cum ar fi `DESIGN.md`: muți temporar în `docs/` tot ce nu e `docs/`, `.claude/` sau `.git/`, creezi proiectul, apoi pui la loc. `docs/`, `.claude/` și `.git/` nu o deranjează.

Ce verifici imediat după, pentru că `create-next-app` 16.5 alege altfel decât stackul:

| Ce vine | Ce faci |
|---|---|
| TypeScript 5 | `npm i -D typescript@^6`, vezi „Versiunea” |
| `cacheComponents: true` | îl păstrezi doar dacă planul prevede ce intră în cache (`next-cache-components-optimizer`); la pagini care citesc baza la fiecare cerere pui `false` |
| `AGENTS.md`, refăcut și de `next dev` | dacă nu îl vrei în proiect: `agentRules: false` și `experimental: { agentUpgrade: false }` în `next.config.ts` |

La altă versiune te uiți în `package.json` și `next.config.ts`, nu presupui.

## TypeScript

### Versiunea

`typescript-eslint` și `eslint-config-next` 16.5 cer TypeScript sub 6.1 (verifici cu `npm view typescript-eslint peerDependencies`). Deci: `npm i -D typescript@^6`.

Pentru verificări mult mai rapide poți pune TypeScript 7 lângă 6. Combinația a fost rulată cu `next build`, ESLint și `tsc`, fără erori:

```json
"devDependencies": {
  "@typescript/native": "npm:typescript@^7.0.2",
  "typescript": "npm:@typescript/typescript6@^6.0.2"
}
```

`npx tsc` devine 7, iar `npx tsc6` este 6.

### Setări

Peste ce generează `create-next-app`:

```json
{ "compilerOptions": { "strict": true, "noUncheckedIndexedAccess": true, "noFallthroughCasesInSwitch": true } }
```

`noUncheckedIndexedAccess` face ca `lista[0]` să fie `T | undefined`, adică exact cum e la rulare. În TypeScript 7 nu mai există `baseUrl`, `target: es5` și `moduleResolution: node`; aliasurile stau doar în `paths`.

### Reguli

**Datele din afară sunt `unknown` până le validezi.** Tipul se deduce din schemă, nu se scrie de două ori:

```ts
import { z } from "zod";
const Produs = z.object({ id: z.uuid(), nume: z.string().min(1), pretBani: z.int().nonnegative() });
type Produs = z.infer<typeof Produs>;

const raspuns: unknown = await (await fetch(url)).json();
const produs = Produs.parse(raspuns); // aici, și doar aici, devine Produs
```

**Stările imposibile nu se pot scrie.** Uniune discriminată în loc de trei booleeni:

```ts
type Stare<T> = { tip: "incarca" } | { tip: "eroare"; mesaj: string } | { tip: "gata"; date: T };

function text(s: Stare<string>): string {
  switch (s.tip) {
    case "incarca": return "Se încarcă…";
    case "eroare": return s.mesaj;
    case "gata": return s.date;
    default: return s satisfies never; // dacă adaugi o stare, compilatorul arată aici
  }
}
```

**`satisfies` în loc de `as`.** Verifică forma și păstrează tipul exact:

```ts
const rute = { acasa: "/", contact: "/contact" } satisfies Record<string, `/${string}`>;
```

**Fără `any`, `@ts-ignore` și `!` ca să treacă.** `as` e acceptabil doar după o verificare pe care compilatorul nu o vede, cu un comentariu.

**Tipurile rutelor vin de la Next.js:**

```tsx
export default async function Pagina({ params }: PageProps<"/produse/[slug]">) {
  const { slug } = await params; // params e Promise de la Next.js 15
}
```

Dacă `PageProps` spune că ruta nu există, rulezi `npx next typegen`.

## Tailwind 4

### Configurarea e în CSS

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root { --fundal: oklch(0.99 0.005 90); --text: oklch(0.22 0.02 260); }
.dark { --fundal: oklch(0.18 0.02 260); --text: oklch(0.95 0.01 90); }

@theme inline { --color-fundal: var(--fundal); --color-text: var(--text); }
@theme { --font-titlu: "Fontul Ales", serif; --breakpoint-3xl: 120rem; }

@utility text-echilibrat { text-wrap: balance; }
```

`@theme` creează clasele (`bg-fundal`, `font-titlu`). `inline` e necesar când valoarea e o altă variabilă care se schimbă cu tema. În Next.js folosești `@tailwindcss/turbopack`; cu webpack rămâne `@tailwindcss/postcss`.

### Vechi și corect

| Tailwind 3 | Tailwind 4 |
|---|---|
| `@tailwind base; …` | `@import "tailwindcss";` |
| `tailwind.config.js` | `@theme`, `@utility`, `@custom-variant` |
| `safelist` | `@source inline("…")` |
| `shadow-sm`, `rounded-sm`, `blur-sm` | `shadow-xs`, `rounded-xs`, `blur-xs` |
| `ring`, `outline-none` | `ring-3`, `outline-hidden` |
| `!p-4`, `bg-[--x]`, `bg-opacity-50` | `p-4!`, `bg-(--x)`, `bg-black/50` |
| bordură gri implicit | bordură `currentColor`: scrii culoarea |
| `start-4`, `end-4` (până la 4.1) | `inset-s-4`, `inset-e-4` (de la 4.2) |

### Capcane

- **Clasele lipite din bucăți nu se generează.** `"bg-" + culoare` nu merge. Faci o hartă cu numele întregi: `{ ok: "bg-green-600", eroare: "bg-red-600" }[stare]`.
- **`@apply` într-un CSS module** cere `@reference "../app/globals.css";` la început.
- **Variantele componentelor** se fac cu `cva`, iar clasele primite din afară se unesc cu `cn` (din shadcn/ui), altfel câștigă regula scrisă ultima în CSS, nu în `className`.
- **Browsere minime:** Safari 16.4, Chrome 111, Firefox 128.
- **Lățimi fixe** (`w-[437px]`) în locul unui `max-w-*`: prima cauză de derulare laterală pe telefon.

## Verificare

```bash
npx tsc --noEmit && npx eslint . && npm run build
git grep -nE --untracked "@ts-ignore|@ts-expect-error|: any\b|as any" -- "*.ts" "*.tsx"
```

Primele trei trec fără erori. A patra nu găsește nimic, sau fiecare rezultat are un motiv scris.

Documentație: https://www.typescriptlang.org/tsconfig/ · https://tailwindcss.com/docs/upgrade-guide · https://tailwindcss.com/docs/theme · https://nextjs.org/docs/app/api-reference/config/typescript
