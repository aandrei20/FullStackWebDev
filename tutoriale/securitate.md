# Securitate

Nu există site „100% sigur”. Există site-uri la care ai închis ușile cunoscute și știi ce faci dacă intră cineva.

## Regulile de bază

1. Cheile stau în `.env.local` și la hosting. Niciodată în cod, în conversație sau în capturi de ecran.
2. Parolă diferită la fiecare serviciu și autentificare în doi pași la GitHub, hosting, domeniu, Supabase sau Firebase, Stripe.
3. Nu testezi niciodată un site care nu e al tău.

## 1. Chei uitate în cod

Înainte de primul push:

```
/secrets-audit
```

Folosește Betterleaks și caută în tot istoricul. **Dacă găsește o cheie:** o **schimbi la furnizor întâi**. Ștergerea din cod nu ajunge: rămâne în istoric.

Pe GitHub, la repo → Settings → Advanced Security, pornești **Secret Protection** și **Push protection**, unde sunt disponibile.

## 2. Auditul codului

```
/security-audit
```

Rulează Semgrep, verifică dependențele și secretele, apoi trece manual prin OWASP Top 10. Fiecare problemă e confirmată sau marcată „de verificat”.

**Trebuie să vezi** raportul în `docs/audit/security/security-audit.md`. `STATUS: INCOMPLET` înseamnă că lipsește o unealtă, nu că e bine: raportul îți spune care. Comenzile de instalare sunt în tutorialul sistemului tău.

**Folosești Firebase?** Regulile de securitate sunt singurul lucru dintre internet și baza ta:

```
/firebase verifică regulile Firestore și Storage și testează-le cu doi utilizatori
```

**Trebuie să vezi** teste în care al doilea utilizator e refuzat la citire, listare, modificare și ștergere.

## 3. Pachetele

```
/dependency-audit
```

Spune care vulnerabilități te ating cu adevărat. Nu rulezi `npm audit fix --force`: poate strica proiectul.

## 4. Limitarea cererilor

Fără limită, cineva poate încerca mii de parole sau îți poate consuma creditul AI.

1. Cont gratuit pe https://upstash.com → Redis → bază nouă → copiezi adresa și tokenul REST în `.env.local`.
2. Ceri:

```
/upstash-ratelimit-js login: 5 încercări pe minut; formular de contact: 3 pe oră
```

**Verifici:** încerci de șase ori parola greșită. A șasea oară primești un mesaj clar, nu o eroare.

## 5. Anti-spam

1. Cont pe https://dash.cloudflare.com → **Turnstile** → widget nou, cu domeniul tău și `localhost`.
2. Ceri: `/turnstile-spin la formularul de contact`.

**Important:** verificarea se face **pe server**. Un widget pus doar în pagină nu oprește nimic.

## 6. Test de penetrare

Doar pe aplicația ta, pornită local sau pe un mediu de probă, cu date de test:

```
/pentest http://localhost:3000
```

Încearcă să vadă datele altui utilizator, să treacă de login, să trimită cod în formulare. Pentru scanarea ZAP ai nevoie de Docker sau de ZAP instalat (https://www.zaproxy.org/download/).

## 7. Reparații

```
/security-fix
```

Repară doar ce e confirmat, cu un test pentru fiecare. Apoi reiei auditul care a găsit problema.

## Când chemi un specialist

Dacă ții date medicale, date despre copii, bani în numele altora sau mii de conturi. Skillurile de aici sunt un început, nu un înlocuitor.

## Dacă s-a întâmplat deja ceva

1. Schimbi cheile și parolele atinse.
2. Oprești funcția vulnerabilă.
3. Notezi orele și ce ai văzut. Nu ștergi loguri.
4. Dacă s-au scurs date personale, ai **72 de ore** să anunți autoritatea (https://www.dataprotection.ro). Vezi [Legal](legal.md) și `/operare`.

Mai departe: [Publicare și domeniu](publicare-si-domeniu.md).
