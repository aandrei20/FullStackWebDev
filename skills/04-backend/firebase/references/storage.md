# Storage: fișierele utilizatorilor

Cere planul Blaze. Skillurile oficiale Firebase nu au o parte pentru Storage, de aceea e scrisă aici, după https://firebase.google.com/docs/storage/security.

## Regulile

`storage.rules`, trecut în `firebase.json` la `"storage": { "rules": "storage.rules" }`:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /poze/{uid}/{fisier} {
      allow read, delete: if request.auth != null && request.auth.uid == uid;
      allow create, update: if request.auth != null && request.auth.uid == uid
        && request.resource.size > 0 && request.resource.size <= 5 * 1024 * 1024
        && request.resource.contentType in ['image/jpeg', 'image/png', 'image/webp'];
    }
  }
}
```

- **Calea spune cine e proprietarul**, deci regula nu mai citește nimic din altă parte.
- **`contentType` e declarat de browser.** Regula oprește greșelile, nu un atacator. Fișierele pe care le văd și alții se verifică și se recodează pe server.
- **Fără SVG și HTML** în folderele utilizatorilor: pot conține cod.
- O regulă poate citi Firestore cu `firestore.get(/databases/(default)/documents/…)`, cel mult două documente pe evaluare, plătite ca orice citire.

## Încărcarea

`lib/firebase/browser.ts`

```ts
import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const app = getApps()[0] ?? initializeApp({
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
});

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

`lib/firebase/incarca-poza.ts`

```ts
import { ref, uploadBytesResumable } from "firebase/storage";
import { storage } from "./browser";

const EXTENSII: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

/** Întoarce calea din Storage. Calea se salvează în baza de date, nu adresa de descărcare. */
export async function incarcaPoza(uid: string, fisier: File, progres: (procent: number) => void): Promise<string> {
  const extensie = EXTENSII[fisier.type];
  if (!extensie) throw new Error("Alege o poză JPG, PNG sau WebP.");
  if (fisier.size === 0 || fisier.size > 5 * 1024 * 1024) throw new Error("Poza trebuie să aibă cel mult 5 MB.");
  const cale = `poze/${uid}/${crypto.randomUUID()}.${extensie}`; // numele original poate conține date personale
  const incarcare = uploadBytesResumable(ref(storage, cale), fisier, { contentType: fisier.type });
  incarcare.on("state_changed", (s) => progres(Math.round((100 * s.bytesTransferred) / s.totalBytes)));
  await incarcare;
  return cale;
}
```

## Afișarea

`getDownloadURL()` întoarce o adresă cu un token care **merge pentru oricine o are și nu expiră singură**. Pentru fișiere private folosești `getBlob()` din browser, care trece prin reguli, sau o adresă semnată cu durată scurtă, făcută pe server după ce ai verificat proprietarul.

## Verificare

Testul „pozele” din [teste-reguli.md](teste-reguli.md) trece. În plus, cu două conturi: adresa pozei lui A, cerută de B prin SDK, e refuzată.
