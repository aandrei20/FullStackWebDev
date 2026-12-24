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

## Deschide ghidul când faci…

Încărcarea skillului nu ajunge: ghidul se deschide înainte de cod. Căile sunt în `guides/`.

| Faci | Deschizi |
|---|---|
| fereastră modală, confirmare | `ui-components/dialog.md`, `ui-behaviors/prevent-page-scroll-under-modal-dialog.md` |
| meniu, listă care se deschide | `ui-components/menu.md`, `ui-atoms/viewport-aware-dropdowns.md` |
| antet, meniu de telefon | `ui-components/navbar.md`, `ui-components/navigation-drawer.md` |
| indiciu la trecerea cu mouse-ul | `ui-components/tooltip.md` |
| taburi, acordeon | `ui-components/tabs.md`, `ui-components/accordion.md` |
| galerie, carusel | `ui-components/carousel.md`, `ui-behaviors/carousel-snap-highlights.md` |
| formular de contact sau de cont | `forms/forms.md`, `forms/validate-input-after-interaction.md`, `accessibility/accessible-error-announcement.md` |
| login, înregistrare, cod prin SMS | `forms/autofill-sign-in-form.md`, `forms/autofill-sign-up-form.md`, `forms/sms-otp-form.md` |
| adresă, plată | `forms/autofill-address-form.md`, `forms/autofill-payment-form.md` |
| listă de alegere stilizată | `forms/branded-select-styling.md` |
| tabel pe telefon, tabel sortabil | `ui-atoms/responsive-table.md`, `ui-behaviors/sortable-table.md` |
| componentă care se adaptează la loc | `css/size-aware-styling.md`, `css/responsive-design.md` |
| temă deschisă și închisă | `visual-design/dark-mode.md`, `ui-components/dark-mode-toggle.md` |
| imaginea principală, imagini de fundal | `performance/optimize-image-priority.md`, `performance/deliver-optimized-decorative-images.md` |
| efect la derulare, poveste pe scroll | `ui-behaviors/scroll-entry-exit-effects.md`, `ui-behaviors/scrollytelling.md` |
| tranziție între pagini | `ui-behaviors/cross-document-transitions.md` |
| pagină care răspunde greu la clic | `performance/identify-inp-causes.md`, `performance/break-up-long-tasks.md` |
| HTML scris de utilizatori | `security/sanitize-untrusted-html.md` |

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
