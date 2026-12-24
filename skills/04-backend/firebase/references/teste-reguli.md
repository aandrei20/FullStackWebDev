# Teste pentru reguli

O regulă netestată e o presupunere. Testele rulează pe emulator, fără cont și fără internet după prima descărcare.

```bash
npm install -D firebase-tools @firebase/rules-unit-testing
npm install firebase
npx firebase-tools emulators:exec --project demo-test --only firestore,storage "node --test teste/"
```

Cere Java 25 sau mai nou (https://adoptium.net). Verificat cu firebase 13.5, firebase-tools 16.0 și `@firebase/rules-unit-testing` 6.0. Mesajele `PERMISSION_DENIED` din timpul rulării sunt refuzurile așteptate.

`firebase.json`

```json
{
  "firestore": { "rules": "firestore.rules", "indexes": "firestore.indexes.json" },
  "storage": { "rules": "storage.rules" },
  "emulators": {
    "auth": { "port": 9099 },
    "firestore": { "port": 8080 },
    "storage": { "port": 9199 },
    "ui": { "enabled": false }
  }
}
```

`firestore.indexes.json`: `{ "indexes": [], "fieldOverrides": [] }`

`firestore.rules`: tiparul pentru date private, cu aceeași validare la creare și la modificare.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function conectat() { return request.auth != null; }
    function alMeu(d) { return conectat() && d.proprietar == request.auth.uid; }

    // aceeași verificare la creare și la modificare: câmpuri, tipuri, lungimi
    function notitaValida(d) {
      return d.keys().hasAll(['proprietar', 'text', 'creat', 'modificat'])
        && d.keys().hasOnly(['proprietar', 'text', 'creat', 'modificat'])
        && d.text is string && d.text.size() > 0 && d.text.size() <= 2000
        && d.creat is timestamp && d.modificat == request.time;
    }

    match /notite/{id} {
      allow read, delete: if alMeu(resource.data);
      allow create: if alMeu(request.resource.data) && notitaValida(request.resource.data)
        && request.resource.data.creat == request.time;
      allow update: if alMeu(resource.data) && notitaValida(request.resource.data)
        && request.resource.data.proprietar == resource.data.proprietar
        && request.resource.data.creat == resource.data.creat;
    }
    // ce nu e scris mai sus e interzis
  }
}
```

Regulile pentru poze sunt în [storage.md](storage.md).

`teste/reguli.test.mjs`

```js
import { readFileSync } from "node:fs";
import { after, before, beforeEach, test } from "node:test";
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from "firebase/firestore";
import { getBytes, ref, uploadBytes } from "firebase/storage";

let mediu;
before(async () => {
  mediu = await initializeTestEnvironment({
    projectId: "demo-test", // prefixul demo- nu poate atinge un proiect real
    firestore: { rules: readFileSync("firestore.rules", "utf8") },
    storage: { rules: readFileSync("storage.rules", "utf8") },
  });
});
beforeEach(async () => { await mediu.clearFirestore(); await mediu.clearStorage(); });
after(() => mediu.cleanup());

const ca = (uid) => mediu.authenticatedContext(uid);
const nota = (uid, extra = {}) => ({ proprietar: uid, text: "lapte", creat: serverTimestamp(), modificat: serverTimestamp(), ...extra });

test("proprietarul creează, citește, listează, modifică și șterge", async () => {
  const db = ca("ana").firestore(); const d = doc(db, "notite/1");
  await assertSucceeds(setDoc(d, nota("ana")));
  await assertSucceeds(getDoc(d));
  await assertSucceeds(getDocs(query(collection(db, "notite"), where("proprietar", "==", "ana"))));
  await assertSucceeds(updateDoc(d, { text: "pâine", modificat: serverTimestamp() }));
  await assertSucceeds(deleteDoc(d));
});

test("altcineva și un vizitator nu ajung la notiță", async () => {
  await assertSucceeds(setDoc(doc(ca("ana").firestore(), "notite/1"), nota("ana")));
  for (const db of [ca("bogdan").firestore(), mediu.unauthenticatedContext().firestore()]) {
    const d = doc(db, "notite/1");
    await assertFails(getDoc(d));
    await assertFails(getDocs(collection(db, "notite")));
    await assertFails(updateDoc(d, { text: "x", modificat: serverTimestamp() }));
    await assertFails(deleteDoc(d));
  }
});

test("datele greșite sunt refuzate la creare și la modificare", async () => {
  const db = ca("ana").firestore();
  await assertFails(setDoc(doc(db, "notite/2"), nota("bogdan")));
  await assertFails(setDoc(doc(db, "notite/2"), nota("ana", { text: 5 })));
  await assertFails(setDoc(doc(db, "notite/2"), nota("ana", { text: "a".repeat(2001) })));
  await assertFails(setDoc(doc(db, "notite/2"), nota("ana", { rol: "admin" })));
  const d = doc(db, "notite/1");
  await assertSucceeds(setDoc(d, nota("ana")));
  await assertFails(updateDoc(d, { proprietar: "bogdan", modificat: serverTimestamp() }));
  await assertFails(updateDoc(d, { text: "a".repeat(2001), modificat: serverTimestamp() }));
  await assertFails(updateDoc(d, { creat: serverTimestamp(), modificat: serverTimestamp() }));
});

test("o colecție nescrisă în reguli e închisă", async () => {
  await assertFails(getDoc(doc(ca("ana").firestore(), "altceva/1")));
});

test("pozele: doar în folderul propriu, doar imagini, cel mult 5 MB", async () => {
  const mic = new Uint8Array(10); const png = { contentType: "image/png" };
  const ana = ca("ana").storage(); const bogdan = ca("bogdan").storage();
  await assertSucceeds(uploadBytes(ref(ana, "poze/ana/a.png"), mic, png));
  await assertSucceeds(getBytes(ref(ana, "poze/ana/a.png")));
  await assertFails(getBytes(ref(bogdan, "poze/ana/a.png")));
  await assertFails(uploadBytes(ref(bogdan, "poze/ana/b.png"), mic, png));
  await assertFails(uploadBytes(ref(ana, "poze/ana/a.svg"), mic, { contentType: "image/svg+xml" }));
  await assertFails(uploadBytes(ref(ana, "poze/ana/mare.png"), new Uint8Array(5 * 1024 * 1024 + 1), png));
});
```

## Ce testezi la fiecare colecție nouă

Proprietarul reușește; alt utilizator și un vizitator sunt refuzați la **citire, listare, modificare, ștergere**; câmp în plus, tip greșit, text prea lung; schimbarea proprietarului; schimbarea rolului. Apoi strici intenționat regula: testul trebuie să pice.

Documentație: https://firebase.google.com/docs/rules/unit-tests · https://firebase.google.com/docs/emulator-suite/install_and_configure
