---
name: compatibilitate-browsere
description: "Compatibilitate între browsere: Baseline, browserslist, Safari și iOS, alternative, test pe Chromium, Firefox, WebKit."
---

# Compatibilitate între browsere

## Regula de decizie

Cauți funcția pe https://webstatus.dev sau https://caniuse.com:

| Stare Baseline | Ce faci |
|---|---|
| **Widely available** (cel puțin 30 de luni în toate browserele principale) | folosești liber |
| **Newly available** | folosești cu alternativă sau `@supports` |
| **Limited availability** | doar ca îmbunătățire: pagina e completă și fără ea |

Baseline nu spune nimic despre accesibilitate, viteză sau browserele din aplicații (Instagram, Facebook). Pe acelea le testezi separat dacă traficul vine din rețele sociale.

## Ținta proiectului

În `package.json`:

```json
"browserslist": ["baseline widely available"]
```

Fără această linie, Next.js folosește Chrome, Edge și Firefox 111 și Safari 16.4. Tailwind 4 cere Firefox 128. Vezi lista reală cu `npx browserslist`.

Next.js transformă sintaxa JavaScript și adaugă câteva polyfill-uri, dar **nu** adaugă API-uri de browser lipsă și nu face CSS nou să meargă în browsere vechi.

## Alternativa, scrisă corect

CSS: întâi varianta care merge peste tot, apoi îmbunătățirea.

```css
.card { margin-block: 1rem; }
@supports (animation-timeline: view()) {
  .card { animation: apare linear both; animation-timeline: view(); }
}
```

JavaScript: întrebi de funcție, nu de browser.

```ts
export async function distribuie(date: { title: string; url: string }) {
  if (navigator.share) {
    try { await navigator.share(date); return; } catch (e) { if ((e as DOMException).name === "AbortError") return; }
  }
  await navigator.clipboard.writeText(date.url);
}
```

Nu detecta browserul din `userAgent`: textul minte și se schimbă.

## Verificare automată în cod

```bash
npm i -D @eslint/css eslint-plugin-compat
```

`@eslint/css` cu regula `css/use-baseline` semnalează CSS-ul prea nou, iar `eslint-plugin-compat` API-urile JavaScript lipsă din browserele țintă.

## Safari și iPhone: ce se strică de obicei

| Problemă | Cauză | Reparație |
|---|---|---|
| Pagina se mărește când apeși într-un câmp | text sub 16 px | `font-size: 16px` în câmpuri |
| Secțiunea „100% din ecran” e tăiată jos | bara browserului | `100svh` la hero, `100dvh` la aplicații |
| Conținut sub crestătură | lipsesc zonele sigure | `viewport-fit=cover` și `env(safe-area-inset-*)` |
| Video-ul nu pornește singur | lipsesc atribute | `muted playsinline autoplay` |
| Sunetul nu pornește | cere un gest | `resume()` la prima apăsare |
| `new Date("2026-12-24 10:00")` dă alt rezultat sau „Invalid Date” | format nestandard | ISO cu `T` și fus: `2026-12-24T10:00:00+02:00` |
| Hover rămas „lipit” după atingere | nu există hover | reguli doar sub `@media (hover: hover)` |
| Datele din `localStorage` dispar | Safari le șterge după 7 zile fără vizită | ce contează stă pe server |
| Butoane sau câmpuri cu alt aspect | stil implicit | `appearance: none` și stil propriu |

## Teste pe trei motoare

`playwright.config.ts`:

```ts
import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  webServer: { command: "npm run build && npm run start", url: "http://localhost:3000", reuseExistingServer: true, timeout: 180_000 },
  use: { baseURL: "http://localhost:3000" },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
    { name: "iphone", use: devices["iPhone 15"] },
    { name: "android", use: devices["Pixel 7"] },
  ],
});
```

```bash
npx playwright install chromium firefox webkit
npx playwright test --project=webkit --project=iphone
```

## Safari adevărat, fără Mac

1. **Un iPhone real**, chiar împrumutat, pe adresa de probă a site-ului. Prinde tastatura, crestătura, derularea. E obligatoriu înainte de lansare.
2. **Playwright WebKit** pe calculatorul tău: prinde cele mai multe diferențe de așezare. Nu e Safari: codecurile și unele API-uri diferă.
3. **GitHub Actions pe macOS**, cu Safari real și simulator iOS. Gratuit fără limită doar la repo-uri publice.

## Capcane

- Emularea de telefon din Chrome schimbă dimensiunea, nu motorul. Safari verde în Chrome nu există.
- Polyfill-uri puse „pentru orice” încetinesc pagina pentru toți.
- O alternativă netestată e o presupunere: o pornești dezactivând funcția și te uiți.

## Verificare

Testele trec pe chromium, firefox și webkit. Pe un iPhone real merg meniul, formularul principal, plata și derularea. În raport scrii ce ai testat pe dispozitiv real și ce doar prin emulare.

Documentație: https://web.dev/baseline · https://nextjs.org/docs/architecture/supported-browsers · https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md · https://playwright.dev/docs/browsers
