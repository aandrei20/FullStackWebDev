---
name: threejs
description: x
---

# Three.js și React Three Fiber

Cuprins peste 18 skilluri. În Next.js pornești mereu de la `threejs-react-three-fiber`; restul sunt referințe pe subiect. Deschide doar ce îți trebuie.

| Subiect | Fișier |
|---|---|
| **React Three Fiber și drei, în Next.js** | [threejs-react-three-fiber](references/threejs-react-three-fiber/ghid.md) |
| scenă, cameră, renderer, bucla de desenare | [threejs-fundamentals](references/threejs-fundamentals/ghid.md) |
| geometrii, instanțiere | [threejs-geometry](references/threejs-geometry/ghid.md) |
| materiale | [threejs-materials](references/threejs-materials/ghid.md) |
| texturi, KTX2 | [threejs-textures](references/threejs-textures/ghid.md) |
| lumini, umbre, medii HDR | [threejs-lighting](references/threejs-lighting/ghid.md) |
| shadere GLSL și TSL | [threejs-shaders](references/threejs-shaders/ghid.md) |
| încărcare GLTF, Draco, Meshopt | [threejs-loaders](references/threejs-loaders/ghid.md) |
| **pregătirea modelelor pentru web** | [threejs-asset-pipeline](references/threejs-asset-pipeline/ghid.md) |
| animații de schelet, mixer | [threejs-animation](references/threejs-animation/ghid.md) |
| mouse, atingere, raycasting | [threejs-interaction](references/threejs-interaction/ghid.md) |
| postprocesare fără React | [threejs-postprocessing](references/threejs-postprocessing/ghid.md) |
| **performanță** | [threejs-performance](references/threejs-performance/ghid.md) |
| fizică | [threejs-physics](references/threejs-physics/ghid.md) |
| etichete HTML și text | [threejs-labels](references/threejs-labels/ghid.md) |
| sunet pozițional | [threejs-audio](references/threejs-audio/ghid.md) |
| export | [threejs-exporters](references/threejs-exporters/ghid.md) |
| VR și AR | [threejs-webxr](references/threejs-webxr/ghid.md) |

## Reguli care au prioritate

1. **Versiunea este `three@0.187.0`.** Fișierele sunt scrise pentru r188, iar ce există doar acolo e marcat. `postprocessing` cere `three` sub 0.188, deci `three@latest` strică instalarea.
2. **În React, postprocesarea se face cu `@react-three/postprocessing`**, nu cu `EffectComposer` din exemplele three. Rețeta e în `miscare-3d`.
3. **WebGL implicit.** WebGPU nu e disponibil peste tot și nu merge cu `postprocessing`.
4. **Canvasul se încarcă doar în browser:** `next/dynamic` cu `ssr: false`, dintr-o componentă client.
5. **Bugetul pentru mobil și varianta fără mișcare** se stabilesc în `miscare-3d` înainte de cod.

6. **Regulile React Compiler resping o parte din exemplele din ghiduri.** Nu pui `eslint-disable`; scrii altfel:

| Ce semnalează ESLint | Ce scrii |
|---|---|
| `react-hooks/refs`: `ref.current` citit la randare | îl citești doar în `useFrame`, `useEffect` sau într-un eveniment |
| `react-hooks/immutability`: modifici ce ai primit din `useThree()`, de exemplu `camera.position` sau `gl.toneMappingExposure` | iei obiectul din argumentul lui `useFrame(({ camera, gl }) => …)` sau îl setezi în `onCreated` |
| modifici un `Vector3` făcut cu `useMemo` | o constantă în afara componentei sau un `useRef` folosit doar în `useFrame` |

## Verificare

- `renderer.info.render.calls` și `.triangles` sunt sub bugetul ales.
- `renderer.info.memory` nu crește după ce intri și ieși de cinci ori din pagină.
- Pagina e folosibilă cu WebGL oprit: conținutul și butoanele nu depind de canvas.
