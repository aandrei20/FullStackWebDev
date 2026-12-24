# Mentenanță

Un site lăsat singur se strică încet: pachete vechi, chei expirate, domenii uitate. O oră pe lună ajunge.

## În prima săptămână

### Află înaintea clienților că site-ul a căzut

```
/operare monitorizare
```

1. Cont gratuit pe https://uptimerobot.com.
2. **New monitor** → HTTP(s) → `https://domeniul-tau.ro/api/sanatate` sau prima pagină.
3. Alerta merge pe un email pe care îl citești.

**Verifici:** pui o adresă greșită pentru zece minute. A venit alerta?

### Află de erori

```
/sentry-get-started
```

Cont pe https://sentry.io. **Verifici** cu o eroare de probă: trebuie să apară în Sentry cu fișierul și rândul. Oprești trimiterea datelor personale.

### Loguri

`/observability-and-instrumentation` scrie loguri pe care le poți căuta. Regula: niciodată parole, chei sau date personale în ele.

### Copie de siguranță

```
/operare-date backup zilnic
```

Pe Firebase: `/firebase copie de siguranță zilnică pentru Firestore` (cere planul Blaze).

Apoi restaurarea de probă. Fără ea nu știi dacă ai o copie.

## Calendar

| Când | Ce faci |
|---|---|
| săptămânal, 10 minute | erorile noi din Sentry; actualizările mici propuse de Dependabot |
| lunar, o oră | trimiți fiecare formular; verifici costurile; `/dependency-audit` |
| la 3 luni | restaurare de probă; cine mai are acces la conturi; `/performance-audit` |
| anual | domeniul, textele legale, versiunile de Node și Next.js |

Pui datele în calendarul tău, nu doar într-un fișier.

## Actualizări

```
/operare actualizează pachetele
```

Cele mici, împreună. Cele mari, una câte una, cu testele rulate după fiecare. Niciodată vineri după-amiază. Corecțiile de securitate nu așteaptă.

## Când cade site-ul

```
/operare site-ul nu merge
```

Ordinea: **1.** revii la versiunea anterioară (Vercel: Instant Rollback) **2.** verifici starea furnizorilor **3.** cauți cauza **4.** scrii ce s-a întâmplat. Întâi pornești site-ul, apoi afli de ce a căzut.

## Documentația

`/documentation` scrie README-ul și verifică fiecare comandă din el; în `/site` pornește singur, în blocul 7. `/documentation-and-adrs` notează **de ce** ai ales ceva, ca să nu refaci aceeași discuție peste un an.

## Predarea către client

```
/predare-client
```

Conturile și domeniul sunt pe numele clientului, cheile se schimbă, accesul tău se scoate sau se notează. Primești și un ghid scurt pentru client, plus lista de semnat la recepție.

## Skillul tău

Repeți aceleași explicații? Fă-ți un skill:

```
/skill-creator verificarea lunară a site-urilor mele
```

Mai departe: [Actualizarea stackului](actualizare.md).
