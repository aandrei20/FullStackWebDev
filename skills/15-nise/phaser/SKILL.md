---
name: phaser
description: x
---

# Jocuri în browser cu Phaser 4

Cuprins peste 33 de skilluri oficiale Phaser. Citește întâi `game-setup-and-config` și `scenes`, apoi doar ce cere jocul.

| Etapă | Fișiere |
|---|---|
| pornire | [game-setup-and-config](references/game-setup-and-config/ghid.md), [scenes](references/scenes/ghid.md), [loading-assets](references/loading-assets/ghid.md), [phaser4-core](references/phaser4-core/ghid.md) |
| ce se vede | [sprites-and-images](references/sprites-and-images/ghid.md), [animations](references/animations/ghid.md), [text-and-bitmaptext](references/text-and-bitmaptext/ghid.md), [graphics-and-shapes](references/graphics-and-shapes/ghid.md), [tilemaps](references/tilemaps/ghid.md), [particles](references/particles/ghid.md), [groups-and-containers](references/groups-and-containers/ghid.md), [game-object-components](references/game-object-components/ghid.md) |
| mișcare și fizică | [physics-arcade](references/physics-arcade/ghid.md), [physics-matter](references/physics-matter/ghid.md), [tweens](references/tweens/ghid.md), [curves-and-paths](references/curves-and-paths/ghid.md), [geometry-and-math](references/geometry-and-math/ghid.md), [actions-and-utilities](references/actions-and-utilities/ghid.md) |
| comenzi și sunet | [input-keyboard-mouse-touch](references/input-keyboard-mouse-touch/ghid.md), [audio-and-sound](references/audio-and-sound/ghid.md) |
| ecran și cameră | [scale-and-responsive](references/scale-and-responsive/ghid.md), [cameras](references/cameras/ghid.md) |
| logică | [events-system](references/events-system/ghid.md), [data-manager](references/data-manager/ghid.md), [time-and-timers](references/time-and-timers/ghid.md) |
| efecte avansate | [filters-and-postfx](references/filters-and-postfx/ghid.md), [lighting](references/lighting/ghid.md), [masks-and-stencils](references/masks-and-stencils/ghid.md), [render-textures](references/render-textures/ghid.md), [custom-rendering](references/custom-rendering/ghid.md), [world3d](references/world3d/ghid.md) |
| cod vechi | [v3-to-v4-migration](references/v3-to-v4-migration/ghid.md), [v4-new-features](references/v4-new-features/ghid.md) |

## În Next.js

```tsx
"use client";
import { useEffect, useRef } from "react";

export function Joc() {
  const cutie = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let joc: { destroy(removeCanvas: boolean): void } | undefined;
    let oprit = false;
    // Phaser atinge `window` la import, deci se încarcă doar aici, în browser
    void import("phaser").then((Phaser) => {
      if (oprit || !cutie.current) return;
      class Start extends Phaser.Scene {
        create() { this.add.text(400, 300, "Apasă ca să începi", { fontSize: "32px" }).setOrigin(0.5); }
      }
      joc = new Phaser.Game({
        type: Phaser.AUTO, parent: cutie.current, width: 800, height: 600, scene: [Start],
        scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      });
    });
    return () => { oprit = true; joc?.destroy(true); };
  }, []);
  return <div ref={cutie} className="mx-auto aspect-[4/3] w-full max-w-3xl" />;
}
```

## Capcane

- **Exemplele de pe internet sunt aproape toate pentru Phaser 3.** Verifică orice bucată copiată în `v3-to-v4-migration`.
- **Sunetul pornește doar după un gest** al utilizatorului.
- **Viteza se calculează cu `delta`**, altfel jocul merge de două ori mai repede pe un ecran de 120 Hz.
- **Scorul trimis de browser poate fi falsificat.** Un clasament cu miză are nevoie de verificare pe server.
- **Imaginile și sunetele au licențe.** Surse libere: https://kenney.nl/assets (CC0) și https://opengameart.org (verifică fiecare fișier).

Documentație: https://docs.phaser.io

## Verificare

Jocul pornește o singură dată în modul strict React, se joacă doar cu atingerea, își păstrează proporțiile pe 360 px și nu mai rulează după ieșirea din pagină.
