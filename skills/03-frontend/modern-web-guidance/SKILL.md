---
name: modern-web-guidance
description: x
---

# Ghiduri pentru platforma web modernă

Peste 200 de ghiduri Chrome, păstrate local. Nu se rulează nicio comandă și nu se trimite nimic în rețea.

## Cum îl folosești

1. **Caută** în [INDEX.md](INDEX.md) cu Grep, după funcția dorită, în engleză: `dialog`, `popover`, `container`, `autofill`, `scroll-driven`, `inp`. Dacă nu găsești, caută în conținut: Grep în `guides/`.
2. **Citește** ghidul potrivit și ghidul general al domeniului, dacă e cazul: `guides/css/css.md`, `guides/forms/forms.md`, `guides/accessibility/accessibility.md`.
3. **Aplică** varianta modernă și alternativa cerută de ghid pentru browserele fără suport.
4. **Verifică** în browser, inclusiv alternativa.

Ghidurile trimit unele la altele prin nume, de exemplu „ghidul local `color.md`”: găsești calea în INDEX.md.

## Suport în browsere

- **Baseline Widely available:** folosești fără alternativă.
- **Baseline Newly available sau mai nou:** aplici alternativa din ghid.
- Dacă proiectul are o listă proprie de browsere (`browserslist`), aceea decide. Vezi `compatibilitate-browsere`.

## În React și Next.js

- Exemplele sunt în HTML, CSS și JavaScript simplu. Le adaptezi fără să renunți la funcția modernă.
- `showModal()` se cheamă prin `ref`, într-un eveniment sau efect, nu la randare.
- `window`, `document` și `HTMLElement` există doar în browser: codul care le atinge stă în componente client, în efecte sau evenimente.
- Pentru `id` și `anchor-name` unice pe instanță folosești `useId()`.
- `@starting-style` și `:root` rămân în CSS global.

## Surse

Ghidurile: GoogleChrome/modern-web-guidance. Textul e CC-BY 4.0, codul Apache-2.0 (vezi `LICENSE`). Starea actuală a unei funcții: https://webstatus.dev și https://caniuse.com
