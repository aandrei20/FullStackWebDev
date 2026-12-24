---
name: operare
description: "Incidente, mentenanță și actualizări: runbook, postmortem, uptime, revenire, calendar lunar."
---

# Operare după lansare

## Site-ul nu merge: ordinea

1. **Confirmi** de pe telefon, pe date mobile. Notezi ora și ce vezi.
2. **Oprești răul, nu cauți cauza.** S-a publicat ceva în ultimele ore? Revii la versiunea anterioară (`hosting-domenii`). Baza de date nu se întoarce odată cu codul: dacă migrarea a schimbat tabele, verifici întâi compatibilitatea.
3. **Anunți** omul responsabil: ce nu merge, de când, când dai următoarea veste.
4. **Verifici starea furnizorilor:** https://www.vercel-status.com · https://www.cloudflarestatus.com · https://status.supabase.com · https://status.stripe.com
5. **Cauți cauza** cu `diagnosing-bugs`, după ce oamenii pot folosi din nou site-ul.
6. **Scrii ce s-a întâmplat** în `docs/incidente/AAAA-LL-ZZ.md`.

```markdown
# <ce nu a mers>
Durata: de la … până la …   Efect: cine și ce nu a putut face
## Cronologie (ore, fapte)
## Cauza (dovada). Dacă nu e dovedită: „necunoscută”, plus ce am exclus
## Ce a ajutat, ce ne-a încetinit
## Ce schimbăm (o persoană și un termen la fiecare)
```

Fără vinovați. „Cineva a greșit” nu e o cauză; „nimic nu oprea publicarea fără teste” este.

## S-au scurs date sau chei

- **Cheie expusă:** o schimbi **acum**, apoi verifici folosirea ei în loguri. Ștergerea din Git nu ajunge. Pași: `secrets-audit`.
- **Date personale:** păstrezi logurile, nu ștergi nimic. Dacă există un risc pentru persoane, operatorul de date anunță ANSPDCP în **cel mult 72 de ore** de când a aflat (art. 33 GDPR); la risc ridicat, și persoanele. Dacă site-ul e al unui client, de obicei clientul e operatorul: îl anunți imediat, în scris. Formular: https://www.dataprotection.ro

## Monitorizare minimă

- **Uptime:** UptimeRobot, gratuit până la 50 de adrese, la 5 minute. Verifici o adresă `/api/sanatate` care întreabă și baza, nu doar prima pagină.
- **Erori:** Sentry, cu `sentry-get-started`.
- **Joburi programate:** un monitor „heartbeat” care te anunță când backupul **nu** a rulat.
- **Alerta ajunge la un om**, pe un canal pe care îl citește. O încerci oprind intenționat ceva pe mediul de probă.

`app/api/sanatate/route.ts`

```ts
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";

export async function GET() {
  const limita = new Promise<never>((_, refuza) => setTimeout(() => refuza(new Error("timp")), 3000));
  try {
    await Promise.race([db.execute(sql`select 1`), limita]);
    return Response.json({ stare: "bine" }, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ stare: "baza" }, { status: 503, headers: { "cache-control": "no-store" } });
  }
}
```

## Calendar

| Când | Ce |
|---|---|
| săptămânal | erori noi din Sentry; actualizările mici propuse de Dependabot |
| lunar | trimiți tu fiecare formular; faci o comandă de probă; linkuri rupte; consum față de limite; `npm audit --omit=dev` |
| la 3 luni | restaurare de probă a copiei (`operare-date`); cine mai are acces la conturi; Lighthouse față de ultima dată |
| anual | domeniu și certificate; texte legale; versiuni de Node și Next.js ieșite din suport |

## Actualizări

`.github/dependabot.yml`

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: { interval: weekly, day: tuesday }
    cooldown: { default-days: 7 }
    groups:
      mici: { update-types: [minor, patch] }
  - package-ecosystem: github-actions
    directory: /
    schedule: { interval: monthly }
```

- Corecțiile de securitate nu așteaptă: le aplici în ziua în care apar.
- Versiunile mici, împreună, după ce trec testele. Cele mari, **una câte una**, cu ghidul de migrare citit.
- Next.js: `npx @next/codemod@latest upgrade`. Dacă folosești Payload, verifici întâi ce versiuni acceptă.
- Next.js 15 primește corecții de securitate până la 31 ianuarie 2027: https://nextjs.org/support-policy
- Nu publici vinerea după-amiaza și nu rulezi `npm audit fix --force`: poate instala versiuni incompatibile.

## Capcane

- „Alertele sunt pornite”, dar merg pe un email pe care nu îl citește nimeni.
- Revenirea la versiunea veche nu a fost încercată niciodată.
- Runbook scris ca eseu. În criză se citesc comenzi, nu paragrafe.

## Verificare

Simulezi un incident pe mediul de probă: oprești baza, aștepți alerta, revii la versiunea anterioară. Notezi cât a durat fiecare pas.

Documentație: https://sre.google/sre-book/postmortem-culture/ · https://gdpr-info.eu/art-33-gdpr/ · https://docs.github.com/en/code-security/dependabot
