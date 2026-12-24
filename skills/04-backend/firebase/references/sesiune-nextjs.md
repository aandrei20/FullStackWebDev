# Sesiuni Firebase în Next.js

Browserul face login cu Firebase Auth, apoi serverul schimbă tokenul pe un cookie `HttpOnly`. De acolo, Server Components și Server Actions știu cine e omul. Restul codului de server rămâne cel din `backend-nextjs`: aceeași ordine de verificări, alt `date/sesiune.ts`.

```bash
npm install firebase firebase-admin server-only zod
```

`lib/firebase/admin.ts`

```ts
import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// Pe App Hosting contul de serviciu vine din mediu. În altă parte: JSON-ul lui, pe un rând, ca secret.
const cont = process.env.FIREBASE_SERVICE_ACCOUNT;
const app = getApps()[0] ?? (cont ? initializeApp({ credential: cert(JSON.parse(cont)) }) : initializeApp());

export const authAdmin = getAuth(app);
export const dbAdmin = getFirestore(app); // trece peste reguli: verifici proprietarul în cod
```

`date/sesiune.ts`

```ts
import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { authAdmin } from "@/lib/firebase/admin";

export const COOKIE = "__session"; // singurul cookie pe care Firebase Hosting îl trimite mai departe
export type Utilizator = { id: string; rol: "client" | "admin" };

export const utilizatorCurent = cache(async (): Promise<Utilizator | null> => {
  const valoare = (await cookies()).get(COOKIE)?.value;
  if (!valoare) return null;
  try {
    const s = await authAdmin.verifySessionCookie(valoare, true); // true: respinge sesiunile revocate
    return { id: s.uid, rol: s.rol === "admin" ? "admin" : "client" }; // custom claim, scris doar de server
  } catch (e) {
    if (e instanceof Error && "code" in e && String(e.code).startsWith("auth/")) return null;
    throw e; // o pană de rețea nu înseamnă „neautentificat”
  }
});
```

`app/cont/actiuni.ts`

```ts
"use server";
import { cookies } from "next/headers";
import { z } from "zod";
import { COOKIE, utilizatorCurent } from "@/date/sesiune";
import { authAdmin } from "@/lib/firebase/admin";

const DURATA = 5 * 24 * 60 * 60; // secunde; Firebase acceptă între 5 minute și 14 zile

export async function deschideSesiune(tokenBrut: unknown): Promise<{ ok: boolean }> {
  const token = z.string().min(1).max(8192).safeParse(tokenBrut);
  if (!token.success) return { ok: false };
  try {
    const t = await authAdmin.verifyIdToken(token.data, true);
    if (Date.now() / 1000 - t.auth_time > 5 * 60) return { ok: false }; // doar după un login proaspăt
    const valoare = await authAdmin.createSessionCookie(token.data, { expiresIn: DURATA * 1000 });
    (await cookies()).set(COOKIE, valoare, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DURATA });
    return { ok: true };
  } catch (e) {
    console.error("deschideSesiune", { cod: e instanceof Error && "code" in e ? e.code : "necunoscut" });
    return { ok: false };
  }
}

export async function inchideSesiune(): Promise<void> {
  const u = await utilizatorCurent();
  if (u) await authAdmin.revokeRefreshTokens(u.id); // iese de pe toate dispozitivele
  (await cookies()).delete(COOKIE);
}
```

`app/cont/intra.ts`, chemat din formularul de login:

```ts
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase/browser";
import { deschideSesiune } from "./actiuni";

export async function intraCuParola(email: string, parola: string): Promise<boolean> {
  const { user } = await signInWithEmailAndPassword(auth, email, parola);
  return (await deschideSesiune(await user.getIdToken())).ok;
}

export async function intraCuGoogle(): Promise<boolean> {
  const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
  return (await deschideSesiune(await user.getIdToken())).ok;
}
```

## Reguli

- **Mesajul la parolă greșită e același** cu cel la email inexistent.
- **Rolul** se pune pe server: `authAdmin.setCustomUserClaims(uid, { rol: "admin" })`. Intră în vigoare la următorul login.
- **Ieșirea din cont** cheamă și `signOut(auth)` în browser, apoi `inchideSesiune()`.
- **Email neconfirmat:** dacă o acțiune cere email confirmat, verifici `email_verified` din sesiune, pe server.
- **Limitare de cereri** la `deschideSesiune`: `upstash-ratelimit-js`.
- Paginile cu date personale nu intră într-un cache comun.
- În [firebase-ssr](firebase-ssr/ghid.md) e altă cale, cu tokenul trimis la fiecare cerere. Nu le amesteci: `initializeServerApp` nu acceptă cookie-ul de sesiune.

## Verificare

Fără cookie, cu un cookie stricat și după `inchideSesiune()` cu vechiul cookie pus la loc: `utilizatorCurent()` întoarce `null` de fiecare dată.

Documentație: https://firebase.google.com/docs/auth/admin/manage-cookies · https://firebase.google.com/docs/auth/admin/custom-claims
