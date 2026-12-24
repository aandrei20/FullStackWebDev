---
name: gsap
description: x
---

# GSAP 3.15

Cuprins peste șase skilluri oficiale GSAP, corectate. Deschide doar fișierul de care ai nevoie.

| Ai nevoie de | Citește |
|---|---|
| tween-uri, easing, stagger, `matchMedia` | [gsap-core](references/gsap-core/ghid.md) |
| secvențe, etichete, poziții | [gsap-timeline](references/gsap-timeline/ghid.md) |
| scroll: pin, scrub, derulare orizontală, `refresh` | [gsap-scrolltrigger](references/gsap-scrolltrigger/ghid.md) |
| SplitText, Flip, MorphSVG, Draggable și restul | [gsap-plugins](references/gsap-plugins/ghid.md) |
| React și Next.js: `useGSAP`, `contextSafe`, curățare | [gsap-react](references/gsap-react/ghid.md) |
| sacadări, `will-change`, `quickTo` | [gsap-performance](references/gsap-performance/ghid.md) |

## Reguli care au prioritate față de fișierele de mai sus

1. **Unealta o alege `miscare-3d`.** GSAP e potrivit pentru secvențe lungi, scroll cu pin și text împărțit pe litere. Un hover sau un fade se fac în CSS.
2. **În React folosești `useGSAP` din `@gsap/react`,** cu `scope`. Fără el, în modul strict animațiile rulează de două ori și rămân după ieșirea din pagină.
3. **`refreshPriority` mai mare se recalculează primul.** Documentația skillului original spunea invers; aici e corectată.
4. **Mișcarea redusă trece prin `gsap.matchMedia()`**, nu printr-un `if` la încărcare: așa reacționează și când utilizatorul schimbă setarea.
5. **O proprietate are un singur stăpân.** Nu anima `transform` pe același element cu GSAP și cu Motion sau cu o tranziție CSS.

## Licență

Biblioteca GSAP e gratuită, inclusiv comercial și cu toate pluginurile, dar are licență proprie, nu MIT. E interzisă în unelte vizuale de animație fără cod care concurează cu Webflow. Textul: https://gsap.com/standard-license

## Verificare

- `ScrollTrigger.getAll().length` rămâne la fel după ce pleci de pe pagină și revii.
- Cu „mișcare redusă” pornită în sistem, conținutul e vizibil și complet.
- În Chrome, Performance: fără cadre peste 16 ms în timpul derulării, pe „4x slowdown”.
