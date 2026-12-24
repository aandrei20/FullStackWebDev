---
name: pwa
description: "PWA în Next.js: manifest, service worker, offline, instalare, notificări push, limite iOS."
---

# PWA în Next.js

Te oprești la prima treaptă care rezolvă cererea. Un site de prezentare sau un blog nu are nevoie de service worker: unul greșit arată oamenilor pagini vechi și se scoate greu.

| Treapta | Obții | Ai nevoie de |
|---|---|---|
| 1 | iconiță pe ecranul telefonului, deschidere ca aplicație | manifest și iconuri |
| 2 | notificări | service worker mic și `web-push` |
| 3 | funcționare fără internet | Serwist |

## Treapta 1: instalabil

`app/manifest.ts`

```ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: "Numele complet", short_name: "Nume", description: "Ce face aplicația.",
    lang: "ro", start_url: "/", scope: "/", display: "standalone",
    background_color: "#ffffff", theme_color: "#ffffff",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-mascabil.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
```

Adaugi și `app/apple-icon.png`, 180×180, fără transparență. Iconul mascabil are desenul în cercul central de 80%, altfel Android îl taie.

## Treapta 2: notificări

Cod complet, cu autentificare și cu listă de adrese permise: [references/notificari.md](references/notificari.md).

- Permisiunea se cere **după** ce omul apasă un buton care spune ce va primi. Cerută la încărcarea paginii, e refuzată și nu mai poate fi cerută.
- Exemplul din documentația Next.js **nu are autentificare**. Nu îl pui așa în producție.
- Fiecare utilizator poate opri notificările din aplicație.

## Treapta 3: fără internet

Serwist, cu pachetul pentru Turbopack: `npm i -D @serwist/turbopack serwist esbuild`. Urmezi ghidul oficial (https://serwist.pages.dev/docs/next/turbo): `withSerwist` în configurație, `app/sw.ts`, o rută care servește service worker-ul și o pagină `/~offline`. `@serwist/next` e pentru webpack.

Ce pui în cache:

| Conținut | Strategie |
|---|---|
| fișiere din `/_next/static` (au amprentă în nume) | cache întâi |
| pagini publice | rețea întâi, cu pagina offline ca rezervă |
| pagini cu date personale, răspunsuri de API cu sesiune, plăți | **niciodată** |

Datele introduse fără internet se țin în IndexedDB și se trimit la revenire. Decizi dinainte ce se întâmplă dacă s-au schimbat între timp pe server.

## Limite pe iPhone

- Nu există fereastră de instalare: omul apasă Partajare, apoi „Adaugă pe ecranul principal”. Îi arăți pașii.
- Notificările merg doar în aplicația instalată, de la iOS 16.4, și fiecare trebuie afișată.
- Nu există sincronizare în fundal.
- Safari șterge datele după 7 zile fără vizită; aplicațiile instalate sunt exceptate.

## Capcane

- **`sw.js` ținut în cache** de server: actualizările nu mai ajung. Îl servești cu `Cache-Control: no-cache`.
- **`skipWaiting` fără anunț:** pagina deschisă rămâne cu fișiere care nu mai există. Arăți „Versiune nouă, reîncarcă”.
- **Service worker activ în dezvoltare** ascunde modificările. Îl pornești doar în producție.
- **`next-pwa`** e abandonat din 2022, deși apare în multe ghiduri.

**Scoaterea unui service worker greșit:** publici la aceeași adresă unul care își șterge cache-urile și se dezinstalează:

```js
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const c of await caches.keys()) await caches.delete(c);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
```

## Verificare

1. Chrome, DevTools, Application, Manifest: fără erori, aplicația se poate instala.
2. Build de producție, apoi Network, Offline și reîncărcare: apare pagina offline, nu dinozaurul.
3. Publici o modificare: ajunge la un browser care avea versiunea veche.
4. Instalezi pe un Android și pe un iPhone real.

Documentație: https://nextjs.org/docs/app/guides/progressive-web-apps · https://serwist.pages.dev · https://web.dev/learn/pwa · https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
