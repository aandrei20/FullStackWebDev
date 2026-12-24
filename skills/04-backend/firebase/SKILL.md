---
name: firebase
description: x
---

# Firebase

Cuprins peste opt skilluri oficiale Firebase, plus partea de Storage și sesiunile Next.js, scrise aici. Deschide doar fișierul de care ai nevoie. **Dacă alegerea între Supabase și Firebase nu e făcută, întâi `planificare`.** Într-un proiect folosești una singură.

| Ai nevoie de | Citește |
|---|---|
| CLI, login, proiect, configurarea aplicației web | [firebase-basics](references/firebase-basics/ghid.md) |
| conturi: email și parolă, Google, alți furnizori | [firebase-auth-basics](references/firebase-auth-basics/ghid.md) |
| **sesiuni în Next.js**: cookie, Server Actions, rol | [sesiune-nextjs.md](references/sesiune-nextjs.md) |
| Firestore: date, interogări, indexuri, timp real | [firebase-firestore](references/firebase-firestore/ghid.md) |
| reguli de securitate Firestore, cu lista de atacuri | [firestore-rules-creation](references/firestore-rules-creation/ghid.md) |
| **fișiere: reguli Storage, încărcare** | [storage.md](references/storage.md) |
| **teste pentru reguli**, pe emulator | [teste-reguli.md](references/teste-reguli.md) |
| evaluarea regulilor existente | [firebase-security-rules-auditor](references/firebase-security-rules-auditor/ghid.md) |
| publicarea unui site static | [firebase-hosting-basics](references/firebase-hosting-basics/ghid.md) |
| publicarea unei aplicații Next.js | [firebase-app-hosting-basics](references/firebase-app-hosting-basics/ghid.md) |
| SDK-ul de client folosit pe server, date reluate în browser | [firebase-ssr](references/firebase-ssr/ghid.md) |

## Reguli care au prioritate față de fișierele de mai sus

1. **CLI-ul e în proiect, la versiune fixată:** `npm install -D firebase-tools`, apoi `npx firebase-tools <comandă>`. Emulatoarele cer Java 25 sau mai nou.
2. **Lucrezi pe emulator, cu un proiect `demo-…`.** Prefixul `demo-` face imposibil accesul la un proiect real.
3. **Ating proiectul real și cer confirmarea utilizatorului, de fiecare dată:** `deploy`, `projects:create`, `firestore:databases:create`, `apphosting:*`, orice ștergere. Spui proiectul pe care rulează. `login` îl face utilizatorul, în terminalul lui.
4. **Firestore: ediția Standard, baza `(default)`**, dacă proiectul nu cere altceva. Ghidul oficial propune Enterprise; o alegi doar pentru o funcție pe care Standard nu o are, notată în plan.
5. **Regiunea nu se mai schimbă după creare.** Pentru utilizatori din România: `europe-west3` (Frankfurt) sau `eur3`, la Firestore și la Storage. La App Hosting, regiunea din Europa e `europe-west4`. Nu copia `us-central1` din exemple.
6. **Regulile pornesc închise**, stau în Git (`firestore.rules`, `storage.rules`) și au teste. „Test mode” din consolă lasă baza deschisă oricui: nu îl folosești.
7. **Admin SDK trece peste reguli.** Codul de pe server verifică proprietarul la fiecare acces, în ordinea din `backend-nextjs`. Regulile apără accesul direct din browser.
8. **Rolul stă în custom claims**, scrise doar de server cu Admin SDK, niciodată într-un document pe care îl poate modifica omul.
9. **Regulile nu filtrează.** O interogare trece doar dacă toate rezultatele ei posibile sunt permise: pui `where("proprietar", "==", uid)` și în cod.
10. **`apiKey` din configurarea web nu e secretă**; protecția vine din reguli și App Check. Fișierul contului de serviciu **este** secret: doar în variabile de mediu.

## Plan și costuri, verificate în decembrie 2026

| | Spark (gratuit) | Blaze (plată după consum, cu card) |
|---|---|---|
| Auth, fără SMS | da | da; cu Identity Platform, gratuit până la 50.000 de utilizatori activi pe lună |
| Firestore Standard | 1 GiB, 50.000 de citiri, 20.000 de scrieri și 20.000 de ștergeri pe zi | aceleași cantități gratuite, apoi se plătește |
| Hosting static | 10 GB, 360 MB transfer pe zi | apoi 0,026 USD/GB stocat, 0,15 USD/GB transferat |
| **Storage** | **nu** | da; cantitatea gratuită există doar pentru regiuni din SUA |
| **App Hosting (Next.js), Cloud Functions** | **nu** | da |
| **Copii de siguranță programate Firestore** | **nu** | da |

- Pe Blaze pui **alertă de buget** înainte de prima publicare. Alerta anunță, nu oprește cheltuiala. Un plafon care chiar oprește (spend cap) există pentru App Hosting și Cloud Functions, **nu** pentru Firestore, Storage și Hosting: https://firebase.google.com/docs/projects/billing/avoid-surprise-bills
- Se plătește pe document citit: o listă fără `limit()` citește tot, de fiecare dată.
- Prețurile: https://firebase.google.com/pricing

## Date personale

**Firebase Authentication prelucrează datele numai în Statele Unite**, indiferent de regiunea aleasă la Firestore. Asta intră în politica de confidențialitate și în lista de împuterniciți, cu `legal-ro`. Dacă datele de cont trebuie să rămână în UE, alegi Supabase cu regiune din UE.

## Ce nu se aplică pe Firebase

`design-postgres-tables`, `supabase-postgres-best-practices`, `postgres-database-migration`, `operare-date`, Drizzle, `payload` și `magazin-online` presupun o bază SQL. Pe Firestore modelezi pornind de la ecrane: ce listă citește fiecare pagină, ce se copiază în document, ce index cere. Schimbarea formei datelor se face cu un script idempotent, rulat întâi pe emulator.

Copie de siguranță zilnică (Blaze, cu confirmare):

```bash
npx firebase-tools firestore:backups:schedules:create --database '(default)' --recurrence DAILY --retention 14d
```

Fișierele din Storage nu intră în ea. Restaurarea se încearcă o dată, într-o bază nouă.

## Capcane

- **`PERMISSION_DENIED` nu se repară cu `if true`.** Cauți regula care a refuzat, în `firestore-debug.log` sau în testul care pică.
- **Regulă doar cu proprietar, fără validare:** omul își poate scrie orice câmp, de orice mărime. Aceeași funcție de validare la `create` și la `update`.
- **`allow write`** include ștergerea. Scrii separat `create`, `update`, `delete`.
- **Ștergerea unui document nu îi șterge subcolecțiile.**
- **Contul șters din Auth** lasă în urmă documentele și fișierele. Ștergerea completă o face serverul.
- **Ascultători uitați:** `onSnapshot` întoarce o funcție de oprire; o chemi la ieșirea din pagină.

## Verificare

1. `npx firebase-tools emulators:exec --project demo-test --only auth,firestore,storage "npm test"`: testele din `teste-reguli.md` trec.
2. Doi utilizatori, A și B: B nu citește, nu listează, nu modifică și nu șterge nimic de-al lui A, nici din browser, nici prin Server Actions.
3. `git grep -nE "if true|allow read, write: if request.auth != null;" -- "*.rules"` nu găsește nimic neexplicat.
4. `npm run build`, apoi cauți `private_key` în `.next/static`: nu apare.

Documentație: https://firebase.google.com/docs/rules · https://firebase.google.com/docs/firestore · https://firebase.google.com/docs/storage/web/start · https://firebase.google.com/support/privacy
