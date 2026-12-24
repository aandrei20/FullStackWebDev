# Publicare și domeniu

## 1. Unde publici

Întrebarea care contează: **aduce site-ul bani cuiva?** Un site de firmă sau făcut contra cost e comercial.

| Situație | Alegere | Cost |
|---|---|---|
| proiect personal | Vercel Hobby | 0 |
| comercial, pagini fixe | Cloudflare Workers | 0, în limitele planului gratuit |
| comercial, aplicație completă | Vercel Pro | 20 USD pe utilizator pe lună |
| proiect care folosește deja Firebase | Firebase Hosting (static) sau App Hosting (Next.js) | static: 0, până la 10 GB și 360 MB pe zi; App Hosting: planul Blaze, după consum |
| server propriu | VPS cu Docker | prețul serverului și timpul tău |

Prețuri verificate în decembrie 2026. Pentru cazul tău: `/hosting-domenii site de firmă, cu formular, 2000 de vizite pe lună`.

## 2. Vercel, pas cu pas

1. Codul e pe GitHub ([Ghidul, pasul 8](../GHID.md#pasul-8-salvezi-codul-pe-github)).
2. https://vercel.com/new → alegi repo-ul → **Import**.
3. **Environment Variables**: numele din `.env.example`, valorile de la tine.
4. **Deploy**.

**Trebuie să vezi** o adresă `.vercel.app` care se deschide.
**Dacă e roșu:** deschizi **Build Logs**, copiezi ultimele rânduri în Claude Code.

**Schimbi o variabilă?** Trebuie să publici din nou: Deployments → ⋯ → Redeploy.

**Revenire la versiunea veche:** Deployments → versiunea bună → **Instant Rollback**. Încearc-o o dată înainte de lansare, ca să știi unde e.

## 3. Cloudflare

```
/cloudflare publică site-ul static pe Workers
```

Prima dată, `npx wrangler login` deschide browserul. **Trebuie să vezi** o adresă `.workers.dev`. Tot aici ai spațiu pentru fișiere (R2) și cozi. O aplicație Next.js cu multă logică pe server poate depăși limitele planului gratuit: skill-ul verifică înainte.

### Firebase Hosting

Are sens dacă ai ales deja Firebase pentru date.

```
/firebase publică site-ul static pe Hosting, întâi pe un canal de probă
```

Conectarea o faci tu, în al doilea terminal: `npx firebase-tools login`. **Trebuie să vezi** întâi o adresă de probă, apoi, după ce confirmi, una `.web.app`. O aplicație Next.js cu logică pe server merge pe **App Hosting**, care cere planul Blaze: pui înainte o alertă de buget.

## 4. Domeniul

1. `.ro`: https://www.rotld.ro sau un partener. Alte terminații: orice registrar.
2. **Pe numele tău sau al firmei**, cu emailul tău. Nu pe numele celui care face site-ul.
3. Pornești reînnoirea automată și autentificarea în doi pași.

Îl legi: Vercel → proiect → Settings → **Domains** → adaugi domeniul. Vercel îți arată una sau două înregistrări DNS. Le copiezi exact la registrar, în secțiunea DNS.

**Trebuie să vezi** „Valid Configuration”. Durează de la câteva minute la 48 de ore. Verifici:

```
nslookup domeniul-tau.ro
```

> **Ai deja email pe domeniu?** Nu șterge înregistrările `MX` și `TXT`. Fără ele, emailul se oprește.

## 5. Verificări automate la fiecare modificare

```
/ci-cd-and-automation
```

Creează un fișier pentru GitHub Actions: la fiecare push rulează verificarea codului, testele și build-ul. **Trebuie să vezi** o bifă verde lângă commit, pe GitHub. Cu X roșu, nu publici.

## 6. Docker

Îți trebuie doar dacă ai server propriu sau vrei o bază de date locală.

```
/docker imagine pentru site-ul Next.js și compose cu Postgres pentru dezvoltare
```

**Verifici:** `docker compose up`, apoi deschizi `http://localhost:3000`.

## 7. Când crește traficul

Nu cumperi servere. `/hosting-domenii` are ordinea: cache, imagini, interogări, joburi în fundal, abia apoi un plan mai mare. Măsori înainte și după.

## 8. Costuri

Ții o listă în `docs/costuri.md`: serviciul, planul, limita, consumul, cine plătește, când expiră. Unde există, pui plafon de cheltuieli. O verifici lunar.

## Dacă ceva nu merge

| Ce vezi | Cauza obișnuită |
|---|---|
| merge local, „500” publicat | lipsește o variabilă de mediu |
| domeniul arată pagina veche | DNS-ul încă se răspândește sau browserul ține minte; încerci de pe telefon, pe date mobile |
| „Too many redirects” | Cloudflare pe „Flexible”; îl pui pe „Full (strict)” |
| adresa cu `www` nu merge | adaugi și varianta cu `www` la Domains |
| emailul nu mai sosește | ai pierdut înregistrările `MX` |

Mai departe: [SEO și lansare](seo-si-lansare.md).
