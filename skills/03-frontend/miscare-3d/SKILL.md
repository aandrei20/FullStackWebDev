---
name: miscare-3d
description: "Alege unealta de mișcare sau 3D (CSS, Motion, GSAP, R3F, dotLottie, Blender), bugete pe mobil, mișcare redusă, modele și randări din Blender pentru web."
---

# Mișcare și 3D

Nu scrii cod până nu există un concept (`concept-vizual`, `docs/concept.md`). Mișcarea are un rol: orientează, răspunde la o acțiune sau povestește. Dacă nu poți spune care, o scoți.

## 1. Alegerea uneltei

Te oprești la **primul** rând care face efectul:

| # | Nevoie | Unealta |
|---|---|---|
| 1 | hover, focus, apăsare, apariție simplă, bandă care curge | CSS |
| 2 | dezvăluire la scroll, bară de progres, parallax simplu | CSS `animation-timeline`, în `@supports` |
| 3 | schimbare de pagină, element comun între pagini | `<ViewTransition>` din React |
| 4 | ieșiri din listă, rearanjare, tragere, arcuri legate de starea React | Motion |
| 5 | pin, scroll în mai mulți pași, text împărțit, Flip, SVG care se transformă | GSAP cu ScrollTrigger |
| 6 | ilustrație animată de un designer | dotLottie |
| 7 | un singur shader pe un fundal | WebGL2 simplu, fără three.js |
| 8 | scenă cu obiecte, lumini, modele | React Three Fiber și drei |

**De unde vine modelul:** geometrie din cod, apoi un model CC0, apoi Blender. Dacă obiectul se vede dintr-un singur unghi sau doar se rotește la derulare, îl randezi în Blender ca imagini și nu mai ai nevoie de WebGL. Tabelul complet: [references/blender.md](references/blender.md).

Detalii pe unealtă: `gsap`, `threejs`, `lenis`, `react-view-transitions`. Alte 470 de rețete: `frontend-atlas`.

## 2. Reguli ca uneltele să nu se bată

1. **Un element are un singur stăpân.** GSAP și Motion pot sta în același proiect, niciodată pe același element. Dacă le vrei pe amândouă: părintele cu una, copilul cu cealaltă.
2. **Un singur motor de cadre.** Lenis merge cu `autoRaf: true` și anunță ScrollTrigger la fiecare derulare. Nu mai pui `lagSmoothing(0)` și nici Lenis în `gsap.ticker`.
3. **Lenis doar pe site-uri de prezentare.** Nu pe aplicații, panouri de admin, documentații. Nu se combină cu ScrollSmoother, `normalizeScroll()`, `scroll-behavior: smooth` sau scroll-snap din CSS.
4. **Scrollul scrie într-un `ref`, `useFrame` citește din el.** Niciodată `setState` la fiecare cadru.
5. **`position: sticky` înaintea lui `pin: true`**, unde se poate: nu sare la redimensionare.
6. **`<ViewTransition>` și o cortină GSAP** nu se pun pe aceeași navigare.
7. **Un singur moment-semnătură pe pagină.** Restul e liniștit.

## 3. Versiuni care merg împreună

```bash
npm install three@0.187.0 @react-three/fiber@^9.8 @react-three/drei@^10.7 @react-three/postprocessing@^3.2 postprocessing@^6.39 gsap @gsap/react lenis motion @lottiefiles/dotlottie-react
npm install -D @types/three@0.187
```

Instalezi doar ce folosești. Combinația a fost instalată și compilată cu Next.js 16.5 și React 19.3.

- **`three` rămâne la 0.187**: `postprocessing` cere sub 0.188.
- **React sub 19.4** cere React Three Fiber 9.
- `npm ls three` trebuie să arate o singură versiune. Două copii dau erori greu de înțeles.

## 4. Rețete gata de folosit

Fișierele din `retete/` au fost compilate, trecute prin ESLint cu regulile React Compiler și rulate în Chromium: desktop, telefon de 390 px, mișcare redusă, fără JavaScript. Copiezi în proiect `nivel.ts` (baza) și, pentru GSAP, `gsap-baza.ts`, apoi rețeta. Adaptezi culorile, textele și ritmul la `DESIGN.md`: sunt mecanisme, nu stiluri.

| Efect | Fișier | Cu mișcare redusă | Pe telefon slab |
|---|---|---|---|
| derulare lină, legată de GSAP | [00-derulare-lina.tsx](retete/00-derulare-lina.tsx) | oprită | la fel |
| hero 3D din sticlă | [01-hero-sticla.tsx](retete/01-hero-sticla.tsx) | poster | poster, WebGL nu se descarcă |
| **cum se încarcă orice scenă 3D** | [01b-scena-incarcata-corect.tsx](retete/01b-scena-incarcata-corect.tsx) | poster | poster |
| fundal cu shader | [02-shader-fundal.tsx](retete/02-shader-fundal.tsx) | un cadru | rezoluție mică |
| poveste în pași, cu imagine fixă | [03-poveste-pasi.tsx](retete/03-poveste-pasi.tsx) | schimbare directă | pași unul sub altul |
| cameră 3D condusă de scroll | [04-camera-pe-scroll.tsx](retete/04-camera-pe-scroll.tsx) | pui poster | pui poster |
| titlu dezvăluit pe linii | [05-titlu-pe-linii.tsx](retete/05-titlu-pe-linii.tsx) | text direct | la fel |
| text aprins la scroll, dezvăluire, progres, parallax, carduri suprapuse | [06-08-09-10-12-css.tsx](retete/06-08-09-10-12-css.tsx), [scroll.css](retete/scroll.css) | text plin | la fel, fără JavaScript |
| text amestecat | [07-text-amestecat.tsx](retete/07-text-amestecat.tsx) | text final | la fel |
| galerie orizontală | [11-galerie-orizontala.tsx](retete/11-galerie-orizontala.tsx) | glisare | glisare |
| hero care se deschide pe tot ecranul | [13-hero-care-se-deschide.tsx](retete/13-hero-care-se-deschide.tsx) | imagine statică | la fel |
| secvență de cadre pe scroll | [14-secventa-cadre.tsx](retete/14-secventa-cadre.tsx) | primul cadru | jumătate din cadre |
| filtrare cu mutare lină | [15-flip-grila.tsx](retete/15-flip-grila.tsx) | schimbare directă | la fel |
| element comun între pagini | [16-element-comun.tsx](retete/16-element-comun.tsx) | instant | la fel |
| cortină între pagini | [17-cortina.tsx](retete/17-cortina.tsx) | navigare normală | la fel |
| intro la prima vizită | [18-intro.tsx](retete/18-intro.tsx) | sărit | la fel |
| schimbarea temei în cerc | [19-tema-in-cerc.tsx](retete/19-tema-in-cerc.tsx) | instant | la fel |
| buton magnetic | [20-buton-magnetic.tsx](retete/20-buton-magnetic.tsx) | oprit | nu există la atingere |
| urmă de imagini | [21-urma-imagini.tsx](retete/21-urma-imagini.tsx) | oprită | nu există la atingere |
| imagini în WebGL, undă la hover și îndoire la scroll | [22-23-imagini-webgl.tsx](retete/22-23-imagini-webgl.tsx) | imagini normale | imagini normale |
| particule care formează un obiect | [24-particule.tsx](retete/24-particule.tsx) | pui poster | 3.000 în loc de 12.000 |
| lumină care urmărește cursorul | [25-lumina-cursor.tsx](retete/25-lumina-cursor.tsx) | rămâne (nu se mișcă singură) | nu există la atingere |
| bandă care curge, cu pauză | [26-banda.tsx](retete/26-banda.tsx) | listă statică | la fel |
| număr care crește | [27-numar.tsx](retete/27-numar.tsx) | valoarea finală | la fel |
| desen și transformare SVG | [28-desen-svg.tsx](retete/28-desen-svg.tsx) | desen complet | la fel |
| taburi cu indicator | [29-taburi.tsx](retete/29-taburi.tsx) | instant | la fel |
| finisaj de film (strălucire, granulație) | [30-postprocesare.tsx](retete/30-postprocesare.tsx) | fără efecte | fără efecte |
| ilustrație Lottie | [31-lottie.tsx](retete/31-lottie.tsx) | cadru oprit | la fel |
| listă cu intrare și ieșire | [32-iesire-si-aranjare.tsx](retete/32-iesire-si-aranjare.tsx) | fără deplasare | la fel |
| model GLB pe care îl învârți | [33-model-glb.tsx](retete/33-model-glb.tsx) | rămâne (se mișcă doar la gest) | poster |

Pentru Blender, trei scripturi rulate cu 5.3.1: [coace.py](retete/blender/coace.py) (materiale procedurale în texturi), [export-web.py](retete/blender/export-web.py) (verifică bugetul și scrie GLB), [randeaza.py](retete/blender/randeaza.py) (poster sau cadre WebP).

Surse de inspirație și demonstrații cu licență verificată: [references/surse.md](references/surse.md).

## 5. Buget pentru mobil

Îl scrii în `docs/concept.md` **înainte** de scenă.

| Ce | Țintă | De unde vine |
|---|---|---|
| apeluri de desenare | în jur de 100 pe cadru pe telefon, sub 1.000 oriunde | documentația R3F (1.000); 100 e practică uzuală |
| tot ce descarcă scena | sub 2 MB | propunerea acestui skill |
| triunghiuri | sub 100.000 | propunerea acestui skill |
| `dpr` | pornire 1,5; coboară la 1, urcă la cel mult 2 | exemplul din documentația R3F |
| lumini cu umbre | cel mult una, mai bine umbră pregătită în textură | propunerea acestui skill |
| canvasuri WebGL | unul pe pagină | browserele închid contextele vechi |

Propunerile se confirmă pe un telefon real, nu pe laptop.

- **Modele:** `npx @gltf-transform/cli optimize model.glb model.opt.glb --compress meshopt --texture-compress webp`. Texturi de cel mult 2048 px. KTX2 consumă mult mai puțină memorie video, dar cere KTX-Software instalat.
- **Decodoarele** Draco și Basis, fonturile 3D și fișierul `.wasm` de la dotLottie stau pe domeniul tău, nu pe un CDN: viteză și GDPR.
- **Buclele se opresc** în afara ecranului și în tab ascuns: `useVizibil` din `nivel.ts`.
- **Posterul e elementul LCP**, iar canvasul apare peste el după primul cadru.
- **Verificarea plăcii grafice și scena pornesc la primul gest** (mișcare de mouse, atingere, derulare, tastă) sau după 6 secunde, nu la încărcare și nu când browserul e „liber”: pe un telefon simulat, verificarea singură a blocat pagina între 0,5 și 1,6 secunde. Fac asta `usePrimulGest` și `useNivel(acum)` din `nivel.ts`.

## 6. Blender

Citești [references/blender.md](references/blender.md) **înainte** de prima comandă către Blender. Pe scurt:

1. `get_objects_summary` întâi. Munca omului nu se atinge fără întrebare; lucrezi în colecția `Web` și salvezi în fișier nou.
2. Modelezi pe etape, cu o captură după fiecare.
3. Coci → exporți → comprimi cu `gltf-transform` → te uiți în pagină.
4. Fără uneltele `*_for_cli` pe Windows: se blochează. Lucrările de fundal merg din terminal.
5. Dacă uneltele `blender` lipsesc sau nu răspund, spui ce trebuie pornit și propui varianta fără Blender. Nu instalezi un pachet comunitar în loc.

## 7. Mișcare redusă și accesibilitate, mereu

- Fără JavaScript și cu mișcare redusă, tot conținutul e vizibil. Nu porni niciodată de la `opacity: 0` scris în HTML.
- Ce se mișcă singur peste 5 secunde are buton de pauză (WCAG 2.2.2).
- Fără pâlpâiri mai dese de 3 pe secundă.
- Canvasul decorativ are `aria-hidden="true"`. Dacă transmite informație, informația există și ca text.
- Mișcare redusă nu înseamnă „fără nimic”: schimbările scurte de opacitate rămân.

## 8. Capcane găsite la rularea rețetelor

- **Sticla iese neagră** când scena e goală și transparentă: materialul refractă ce e în spate. Îi trebuie fundal și ceva cu contrast.
- **`#include <colorspace_fragment>`** într-un shader trebuie să stea singur pe rând, altfel shaderul nu compilează.
- **Strălucirea (Bloom) nu apare** dacă luminanța materialului nu trece de `luminanceThreshold`. Contează culoarea înmulțită cu intensitatea, nu doar intensitatea.
- **`contextSafe` din `@gsap/react` care citește un `ref`** e respins de regulile React Compiler. Într-un eveniment obișnuit folosești o funcție simplă.
- **`play()` de la dotLottie chemat înainte de încărcare se pierde.** Asculți și evenimentul `load`.
- **`Environment preset="…"`** descarcă imaginea de pe un CDN străin. Desenezi lumina cu `Lightformer` sau găzduiești fișierul.
- **Avertismentul `THREE.Clock` depreciat** vine din interiorul React Three Fiber 9. E inofensiv.
- **`refreshPriority`** în ScrollTrigger: valoarea mai mare se recalculează prima.

## 9. Licențe

GSAP are licență proprie, gratuită și comercial. Demonstrațiile Codrops sunt de obicei MIT, dar imaginile și fonturile din ele nu. Shaderele de pe Shadertoy sunt implicit necomerciale (CC BY-NC-SA). Modelele 3D au fiecare licența lor: o notezi în `THIRD_PARTY.md`.

## Verificare

1. `npx tsc --noEmit`, `npx eslint .`, `npm run build`: fără erori.
2. Consola e goală pe fiecare pagină cu mișcare.
3. **Te uiți la capturi**, nu doar la teste verzi: o scenă neagră trece de orice test care verifică dacă există un canvas.
4. Mișcare redusă pornită: conținut complet, nimic nu se mișcă singur.
5. Până la primul gest, în Performance nu apare niciun context WebGL și pachetul scenei nu e cerut din rețea.
6. Chrome, Performance, „4x slowdown” și un telefon real: derularea rămâne fluidă.
7. Intri și ieși de cinci ori din pagină: `ScrollTrigger.getAll().length` și `renderer.info.memory` nu cresc.
8. La final, `review-animations`.

Documentație: https://r3f.docs.pmnd.rs/advanced/scaling-performance · https://r3f.docs.pmnd.rs/advanced/pitfalls · https://gsap.com/docs/v3/Plugins/ScrollTrigger/ · https://motion.dev/docs/react-accessibility · https://react.dev/reference/react/ViewTransition · https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
