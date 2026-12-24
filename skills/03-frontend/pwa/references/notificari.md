# Notificări push, cu autentificare

```bash
npm i web-push && npm i -D @types/web-push
npx web-push generate-vapid-keys
```

Cheia publică merge în `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, cea privată în `VAPID_PRIVATE_KEY`, doar pe server. `VAPID_SUBJECT` este `mailto:` urmat de o adresă a site-ului.

`public/sw.js`

```js
self.addEventListener("push", (e) => {
  const d = e.data?.json() ?? {};
  e.waitUntil(self.registration.showNotification(d.titlu ?? "Mesaj nou", { body: d.text, icon: "/icon-192.png", data: { cale: d.cale ?? "/" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const adresa = new URL(e.notification.data.cale, self.location.origin);
  if (adresa.origin === self.location.origin) e.waitUntil(self.clients.openWindow(adresa.href));
});
```

`notificari/server.ts`

```ts
import "server-only";
import webpush, { WebPushError } from "web-push";
import { z } from "zod";

// Serverul va trimite cereri la adresa primită din browser: fără listă, cineva îl poate trimite spre rețeaua internă.
const GAZDE = ["fcm.googleapis.com", "updates.push.services.mozilla.com", "web.push.apple.com"];
const permisa = (gazda: string) => GAZDE.includes(gazda) || gazda.endsWith(".push.apple.com") || gazda.endsWith(".notify.windows.com");

export const Abonament = z.object({
  endpoint: z.url().max(1000).refine((u) => { const a = new URL(u); return a.protocol === "https:" && a.port === "" && permisa(a.hostname); }, { error: "Serviciu de notificări necunoscut." }),
  keys: z.object({ p256dh: z.string().max(200), auth: z.string().max(100) }),
});
export type Abonament = z.infer<typeof Abonament>;

/** Întoarce false când abonamentul nu mai există și trebuie șters din baza de date. */
export async function trimite(abonament: Abonament, mesaj: { titlu: string; text: string; cale: string }): Promise<boolean> {
  webpush.setVapidDetails(process.env.VAPID_SUBJECT!, process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
  try {
    await webpush.sendNotification(abonament, JSON.stringify(mesaj), { TTL: 3600, timeout: 10_000 });
    return true;
  } catch (e) {
    if (e instanceof WebPushError && (e.statusCode === 404 || e.statusCode === 410)) return false;
    throw e;
  }
}
```

În Server Action-ul care salvează abonamentul: verifici sesiunea, apoi `Abonament.parse`, apoi scrii în tabel `utilizator_id`, `endpoint` (unic), `p256dh`, `auth`. Trimiterea se face doar din cod de server, niciodată dintr-o acțiune pe care o poate chema oricine.

`notificari/buton.tsx`

```tsx
"use client";
import { useState } from "react";

function dinBase64(cheie: string) {
  const b = atob((cheie + "=".repeat((4 - (cheie.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

export function ButonNotificari({ salveaza }: { salveaza: (a: PushSubscriptionJSON) => Promise<void> }) {
  const [mesaj, setMesaj] = useState("");
  async function porneste() {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      setMesaj("Pe iPhone, adaugă întâi site-ul pe ecranul principal și deschide-l de acolo.");
      return;
    }
    if ((await Notification.requestPermission()) !== "granted") { setMesaj("Notificările sunt blocate din setările browserului."); return; }
    const inregistrare = await navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
    await navigator.serviceWorker.ready;
    const abonament = await inregistrare.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: dinBase64(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!) });
    await salveaza(abonament.toJSON());
    setMesaj("Gata, vei primi notificări despre comenzi.");
  }
  return <div><button type="button" onClick={() => void porneste()} className="min-h-11 rounded border px-4">Anunță-mă când se schimbă comanda</button><p role="status">{mesaj}</p></div>;
}
```

Test local: `npx next dev --experimental-https`, apoi trimiți o notificare către propriul abonament.
