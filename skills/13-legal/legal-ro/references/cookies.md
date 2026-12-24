# Cookie-uri și acord

## Întâi inventarul real

Fereastră privată, site-ul de producție, DevTools: Application (Cookies, Local Storage) și Network (domenii externe). Faci lista înainte de acord și după.

| Element | Necesar? | De ce |
|---|---|---|
| sesiune de login, coș, alegerea limbii, alegerea din banner | strict necesar | fără el serviciul cerut nu merge |
| statistici, hărți, video, fonturi de la terți, reclame | **cere acord** | nu e indispensabil |

**Dacă nu ai nimic neesențial, nu pui banner.** Explici cookie-urile necesare în politică. E varianta cea mai bună pentru om și pentru viteză. Alegeri care ajută: fonturi găzduite local (`next/font`), Umami, hartă încărcată la clic, video cu imagine și buton.

## Bannerul corect

- „Refuz” e pe **același ecran** cu „Accept”, la fel de mare și de vizibil.
- Nimic neesențial nu pornește înainte de alegere. Închiderea sau derularea nu înseamnă acord.
- Categorii, fără bife precompletate.
- Un link permanent „Setări cookie-uri” în subsol, cu care acordul se retrage la fel de ușor.
- Site-ul merge și după refuz.
- Se poate folosi doar de la tastatură și nu acoperă pagina pe telefon.
- Păstrezi versiunea textului și data alegerii. O ceri din nou când se schimbă ceva sau după cel mult 12 luni.

Bibliotecă: `vanilla-cookieconsent` (MIT), https://cookieconsent.orestbida.com

Blocarea reală a unui script, cu biblioteca de mai sus:

```html
<script type="text/plain" data-category="statistici" data-src="https://exemplu.ro/statistici.js"></script>
```

`type="text/plain"` face ca browserul să nu îl ruleze până nu schimbă biblioteca tipul, după acord. Un banner care doar se afișează, fără să blocheze, nu ajută.

## Conținut de la terți, la clic

`componente/harta-la-clic.tsx`

```tsx
"use client";
import { useState, type ReactNode } from "react";

export function LaClic({ serviciu, adresa, children }: { serviciu: string; adresa: string; children: ReactNode }) {
  const [arata, setArata] = useState(false);
  if (arata) return children;
  return (
    <div className="grid place-items-center gap-2 border p-6">
      <p>{adresa}</p>
      <p>La încărcare, {serviciu} primește adresa ta IP.</p>
      <button type="button" onClick={() => setArata(true)} className="min-h-11 rounded border px-4">Arată harta</button>
    </div>
  );
}
```

## Verificare

1. Fereastră privată, fără să apeși nimic: Network arată doar domeniul tău și serviciile strict necesare.
2. „Refuz”: la fel, inclusiv după reîncărcare.
3. „Accept”, apoi retragere din subsol: cookie-urile neesențiale dispar.
4. Totul se poate face cu Tab și Enter.

Surse: https://www.edpb.europa.eu (Ghidul 05/2020 privind consimțământul și Ghidul 2/2023) · Legea 506/2004, https://legislatie.just.ro
