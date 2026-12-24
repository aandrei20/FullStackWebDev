---
name: maplibre
description: x
---

# Hărți cu MapLibre

Cuprins peste cinci skilluri oficiale MapLibre.

| Ai nevoie de | Citește |
|---|---|
| alegerea sursei: GeoJSON sau tile-uri, furnizor gratuit | [maplibre-tile-sources](references/maplibre-tile-sources/ghid.md) |
| harta e goală, straturi care nu apar, CORS | [maplibre-source-wiring](references/maplibre-source-wiring/ghid.md) |
| hartă proprie într-un singur fișier, găzduită ieftin | [maplibre-pmtiles-patterns](references/maplibre-pmtiles-patterns/ghid.md) |
| culori, etichete, ordinea straturilor | [maplibre-cartography](references/maplibre-cartography/ghid.md) |
| relief, umbre de teren, 3D | [maplibre-terrain-rendering](references/maplibre-terrain-rendering/ghid.md) |

## Pornire în Next.js

```bash
npm install maplibre-gl
```

```tsx
"use client";
import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export function Harta({ lng, lat, titlu }: { lng: number; lat: number; titlu: string }) {
  const cutie = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!cutie.current) return;
    const harta = new maplibregl.Map({
      container: cutie.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [lng, lat], // întâi longitudinea, apoi latitudinea
      zoom: 15,
      cooperativeGestures: true, // pagina se poate derula peste hartă pe telefon
    });
    harta.addControl(new maplibregl.NavigationControl());
    new maplibregl.Marker().setLngLat([lng, lat]).setPopup(new maplibregl.Popup().setText(titlu)).addTo(harta);
    return () => harta.remove();
  }, [lng, lat, titlu]);
  return <div ref={cutie} role="region" aria-label={`Hartă: ${titlu}`} className="h-96 w-full" />;
}
```

## Capcane

- **Ordinea coordonatelor** e longitudine, latitudine. Google Maps le arată invers.
- **Fără înălțime, harta nu se vede.** Containerul are nevoie de `height`.
- **`setHTML` cu text de la utilizatori înseamnă XSS.** Folosește `setText`.
- **Atribuirea OpenStreetMap rămâne vizibilă**, licența datelor o cere.
- **OpenFreeMap e gratuit și fără cheie, dar fără garanție de funcționare.** Pentru un site important, vezi PMTiles pe stocarea ta.
- **Adresa apare și ca text**, cu link spre navigare: harta singură nu e accesibilă.

## Date geospațiale

Pentru „ce e în raza mea”, calculele se fac în baza de date, cu PostGIS, nu în browser:

```sql
create extension if not exists postgis with schema extensions;
alter table locuri add column pozitie extensions.geography(point, 4326);
create index locuri_pozitie on locuri using gist (pozitie);
-- locuri la cel mult 5 km, cele mai apropiate primele
select id, nume, extensions.st_distance(pozitie, extensions.st_point(26.10, 44.43)::extensions.geography) as metri
from locuri
where extensions.st_dwithin(pozitie, extensions.st_point(26.10, 44.43)::extensions.geography, 5000)
order by metri;
```

Documentație: https://maplibre.org/maplibre-gl-js/docs/ · https://openfreemap.org · https://supabase.com/docs/guides/database/extensions/postgis

## Verificare

Harta apare fără erori în consolă, se poate derula pagina peste ea pe telefon, iar la ieșirea din pagină nu rămân contexte WebGL deschise (avertismentul „Too many active WebGL contexts” nu apare).
