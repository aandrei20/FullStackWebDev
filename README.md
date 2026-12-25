# FullStackWebDev

Un set de 112 skilluri pentru Claude Code, cu care construiești un site complet: plan, design, frontend cu animații și 3D, backend, teste, securitate, lansare. Totul e explicat în română, pentru cineva care pornește de la zero.

**Nu ai mai făcut niciodată un site? Începe cu [GHID.md](GHID.md).**

## Ce e un skill

Un fișier cu instrucțiuni și exemple pe care Claude Code îl citește când are nevoie. Îl chemi scriind `/` și numele lui, de exemplu `/site`. O parte pornesc și singure, când subiectul se potrivește.

- **42 sunt scrise sau adaptate aici**, în folderul [`skills/`](skills/).
- **70 sunt scrise de alții** și se descarcă de la autorii lor, la o versiune fixată și verificată. Lista, autorii și licențele: [THIRD_PARTY.md](THIRD_PARTY.md).
- **9 sunt opționale** (jocuri, Web3, extensii de browser și altele) și se instalează doar dacă le ceri.

## Instalare

Ai nevoie de Claude Code, Git și Node.js 22 sau mai nou. Instalarea lor, pas cu pas: [Windows](tutoriale/instalare-windows.md) · [macOS](tutoriale/instalare-macos.md) · [Linux](tutoriale/instalare-linux.md).

**Windows** (PowerShell):

```powershell
git clone https://github.com/aandrei20/FullStackWebDev.git
cd FullStackWebDev
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

**macOS și Linux:**

```bash
git clone https://github.com/aandrei20/FullStackWebDev.git
cd FullStackWebDev
sh install.sh
```

Instalatorul pune skillurile în `~/.claude/skills`. **Nu șterge și nu suprascrie** un skill pe care îl ai deja: îl sare și îți spune.

| Vreau | Adaug la comanda de instalare |
|---|---|
| și skillurile opționale | `--cu-optionale` |
| doar anumite categorii (1-15) | `--categorii 2,3` |
| doar anumite skilluri | `--doar site,gsap` |
| să văd ce ar face, fără să facă | `--simulare` |

**Blender (opțional).** Claude poate modela, randa și exporta obiecte 3D pentru site prin serverul MCP oficial Blender Lab. Se instalează separat, în câteva minute: [tutorialul 3D](tutoriale/3d.md#5-blender-modele-și-imagini-făcute-de-claude).

Alte comenzi:

```bash
node scripts/stack.mjs verifica        # e totul întreg?
node scripts/stack.mjs lista           # ce conține stackul
node scripts/stack.mjs actualizari     # ce s-a schimbat la autori
node scripts/stack.mjs dezinstaleaza   # scoate doar ce a instalat el
```

## Folosire

Deschizi terminalul în folderul site-ului, pornești `claude`, apoi scrii:

```
/site vreau un site de prezentare pentru o cafenea, cu meniu și rezervări
```

`/site` te trece prin opt blocuri și se oprește după fiecare, ca să hotărăști tu. Skillurile și auditurile le pornește singur. În blocul de backend se oprește și înainte de cod, ca să aprobi designul. Dacă vrei să lucreze fără întrebări, îi ceri explicit [modul nesupravegheat](GHID.md#fără-întrebări-modul-nesupravegheat). Tu scrii doar comenzile care atacă aplicația sau schimbă mult cod, de exemplu `/pentest` și `/refactor`.

```mermaid
flowchart LR
  A[1. Plan] --> B[2. Design] --> C[3. Frontend] --> D[4. Backend și date]
  D --> E[5. Teste] --> F[6. Securitate] --> G[7. Lansare] --> H[8. După lansare]
```

Dacă ai deja un proiect, începi cu `/project-analysis`. Dacă nu mai știi unde ai rămas, scrii `/toolkit`.

## Tutoriale

| Început | Construcție | Publicare | Întreținere |
|---|---|---|---|
| [Instalare Windows](tutoriale/instalare-windows.md) | [Frontend și animații](tutoriale/frontend-si-animatii.md) | [Securitate](tutoriale/securitate.md) | [Mentenanță](tutoriale/mentenanta.md) |
| [Instalare macOS](tutoriale/instalare-macos.md) | [3D](tutoriale/3d.md) | [Publicare și domeniu](tutoriale/publicare-si-domeniu.md) | [Actualizare](tutoriale/actualizare.md) |
| [Instalare Linux](tutoriale/instalare-linux.md) | [Backend și bază de date](tutoriale/backend-si-baza-de-date.md) | [SEO și lansare](tutoriale/seo-si-lansare.md) | [Dezinstalare](tutoriale/dezinstalare.md) |
| [Primul site de la zero](tutoriale/primul-site.md) | [Autentificare și plăți](tutoriale/autentificare-si-plati.md) | [Legal](tutoriale/legal.md) | [Probleme frecvente](tutoriale/probleme-frecvente.md) |
| | [Testare](tutoriale/testare.md) | | |

## Ce acoperă

Fiecare subiect are un skill principal și un tutorial. Tabelul cu **toate comenzile**, în ordinea folosirii, e în [GHID.md](GHID.md#toate-skillurile).

<!-- tabel:elemente -->

### 1. Planificare

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Cerințe | `/spec-driven-development` | `project-analysis`, `feature-completeness-audit` | Markdown în docs/ | [primul-site](tutoriale/primul-site.md) |
| Cercetare utilizatori și concurență | `/customer-research` | `competitor-profiling` | WebFetch, surse publice | [primul-site](tutoriale/primul-site.md) |
| Arhitectură | `/planificare` | `backend-design` | Mermaid, ADR | [primul-site](tutoriale/primul-site.md) |
| Alegerea stack-ului | `/planificare` | `supabase`, `firebase` | Next.js 16 + TypeScript + Tailwind + Supabase sau Firebase | [primul-site](tutoriale/primul-site.md) |
| Estimare | `/planificare` | – | estimare pe trei valori | [primul-site](tutoriale/primul-site.md) |

### 2. Design

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| UI | `/frontend-design` | `concept-vizual`, `ui-ux-audit` | Tailwind 4, shadcn/ui | [primul-site](tutoriale/primul-site.md) |
| UX | `/ux-heuristics` | `ui-ux-audit` | euristici Nielsen și Krug | [primul-site](tutoriale/primul-site.md) |
| Design system | `/shadcn` | `better-colors`, `better-typography` | shadcn/ui, tokeni @theme | [primul-site](tutoriale/primul-site.md) |
| Tipografie și culori | `/better-typography` | `better-colors` | next/font, OKLCH | [primul-site](tutoriale/primul-site.md) |
| Branding | `/logo-design` | – | SVG | [primul-site](tutoriale/primul-site.md) |
| Prototipare | `/prototype` | `awwwards` | variante direct în cod | [primul-site](tutoriale/primul-site.md) |

### 3. Frontend

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| HTML/CSS | `/modern-web-guidance` | – | platforma web, Baseline | [primul-site](tutoriale/primul-site.md) |
| JavaScript/TypeScript | `/typescript-tailwind` | – | TypeScript 6, Tailwind 4 | [primul-site](tutoriale/primul-site.md) |
| Framework-uri | `/react-best-practices` | `next-performance`, `next-bundle-optimizer`, `next-dev-loop`, `next-cache-components-optimizer`, `frontend-audit`, `frontend-fix` | Next.js 16.5, React 19.3 | [primul-site](tutoriale/primul-site.md) |
| Componente | `/shadcn` | `frontend-atlas` | shadcn/ui, Magic UI, React Bits | [primul-site](tutoriale/primul-site.md) |
| State management | `/stare-si-formulare` | – | nuqs (URL), TanStack Query (date de pe server), Zustand (restul) | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Formulare | `/stare-si-formulare` | – | react-hook-form, Zod | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Responsive | `/better-layout` | `mobile-native`, `responsive-audit` | container queries | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Animații | `/frontend-atlas` | `miscare-3d`, `gsap`, `lenis`, `react-view-transitions`, `review-animations` | CSS, Motion 15, GSAP 3.15, Lenis, dotLottie | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| 3D/WebGL | `/threejs` | `miscare-3d`, `frontend-atlas` | three 0.187.0, R3F 9.8, drei 10.7, postprocessing 6.39; Blender 5.1+ prin MCP (opțional) | [3d](tutoriale/3d.md) |
| Accesibilitate | `/better-accessibility` | `ui-ux-audit` | axe-core | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Compatibilitate între browsere | `/compatibilitate-browsere` | `modern-web-guidance` | browserslist, Playwright pe 3 motoare | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| PWA | `/pwa` | – | manifest, service worker | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |

### 4. Backend

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Logică server | `/backend-nextjs` | `backend-build`, `backend-audit` | Server Actions, Route Handlers | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| API REST | `/api-and-interface-design` | `backend-nextjs` | Route Handlers, OpenAPI | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| API GraphQL | `/graphql-schema` (opțional) | – | schemă GraphQL | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Autentificare | `/supabase` | `backend-nextjs`, `firebase` | Supabase Auth sau Firebase Auth | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| Autorizare | `/backend-nextjs` | `supabase`, `backend-audit`, `firebase` | verificare pe server + RLS sau reguli Firebase | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Fișiere și media | `/supabase` | `firebase` | Supabase Storage sau Firebase Storage | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Timp real | `/supabase` | `backend-nextjs`, `firebase` | Supabase Realtime sau Firestore | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Joburi în fundal | `/backend-nextjs` | – | `after()`, Supabase Cron + Queues | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Emailuri și notificări | `/resend` | `react-email`, `email-best-practices`, `pwa` | Resend, React Email | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| Căutare | `/backend-nextjs` | – | Postgres full-text, pg_trgm | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |

### 5. Date

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Modelare | `/design-postgres-tables` | – | Postgres | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| SQL și NoSQL | `/supabase-postgres-best-practices` | `design-postgres-tables`, `firebase` | Postgres, jsonb; Firestore | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Migrări | `/postgres-database-migration` | – | Drizzle Kit sau migrări Supabase | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Optimizare | `/supabase-postgres-best-practices` | – | EXPLAIN, indexuri | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Caching | `/backend-nextjs` | `next-cache-components-optimizer` | cache Next.js, Upstash Redis | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Backup și recuperare | `/operare-date` | – | supabase db dump, pg_dump | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Import/export | `/operare-date` | – | CSV, Excel | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Rapoarte | `/operare-date` | – | vederi SQL | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |

### 6. Integrări

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Plăți | `/stripe-best-practices` | `plati-romania` | Stripe Checkout | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| API-uri externe | `/backend-nextjs` | – | fetch cu timp limită și reîncercare | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Webhooks | `/backend-nextjs` | `stripe-best-practices` | semnătură, idempotență | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| Hărți | `/maplibre` | – | MapLibre GL, OpenFreeMap | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Social login | `/supabase` | `backend-nextjs`, `firebase` | Supabase Auth sau Firebase Auth (Google, GitHub) | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| Funcții AI | `/ai-sdk` | – | AI SDK | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |

### 7. Calitate

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Testare unitară | `/vitest` | `write-tests` | Vitest 5, Testing Library | [testare](tutoriale/testare.md) |
| Testare de integrare | `/write-tests` | `vitest` | Vitest, MSW, PGlite (fără Docker) | [testare](tutoriale/testare.md) |
| Testare end-to-end | `/playwright-best-practices` | `e2e-testing`, `playwright-cli` | Playwright | [testare](tutoriale/testare.md) |
| Testare vizuală | `/playwright-best-practices` | `responsive-audit` | toHaveScreenshot | [testare](tutoriale/testare.md) |
| Testare de încărcare | `/k6` | – | k6 | [testare](tutoriale/testare.md) |
| Debugging | `/diagnosing-bugs` | `bug-hunt` | Next DevTools, source maps | [testare](tutoriale/testare.md) |
| Code review | `/audit-calitate` | – | ESLint, tsc, Knip, jscpd | [testare](tutoriale/testare.md) |
| Refactorizare | `/refactor` | – | teste de caracterizare | [testare](tutoriale/testare.md) |

### 8. Securitate

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Audit de cod | `/security-audit` | `security-fix` | Semgrep CE, OSV-Scanner, Betterleaks | [securitate](tutoriale/securitate.md) |
| Penetration testing | `/pentest` | – | OWASP ZAP (cere Java 17+ sau Docker) | [securitate](tutoriale/securitate.md) |
| Dependențe | `/dependency-audit` | – | npm audit, OSV-Scanner | [securitate](tutoriale/securitate.md) |
| Secrete | `/secrets-audit` | – | Betterleaks | [securitate](tutoriale/securitate.md) |
| Rate limiting | `/upstash-ratelimit-js` | – | Upstash Ratelimit; fără cont: rate-limiter-flexible | [securitate](tutoriale/securitate.md) |
| Anti-spam | `/turnstile-spin` | – | Cloudflare Turnstile | [securitate](tutoriale/securitate.md) |

### 9. Infrastructură

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Hosting | `/hosting-domenii` | `cloudflare`, `firebase` | Vercel Hobby (necomercial), Cloudflare Workers (comercial, static) | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |
| Domenii și DNS | `/hosting-domenii` | – | Cloudflare DNS | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |
| Docker | `/docker` | – | Docker, Compose | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |
| CI/CD | `/ci-cd-and-automation` | – | GitHub Actions | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |
| Cloud | `/cloudflare` | – | Workers, R2, Queues | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |
| Scalare | `/hosting-domenii` | – | CDN, cache, replici | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |
| Costuri | `/hosting-domenii` | – | praguri și alerte | [publicare-si-domeniu](tutoriale/publicare-si-domeniu.md) |

### 10. Operare

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Loguri | `/observability-and-instrumentation` | – | Pino | [mentenanta](tutoriale/mentenanta.md) |
| Monitorizare | `/observability-and-instrumentation` | `operare` | UptimeRobot gratuit | [mentenanta](tutoriale/mentenanta.md) |
| Erori | `/sentry-get-started` | – | Sentry | [mentenanta](tutoriale/mentenanta.md) |
| Incidente | `/operare` | – | runbook, postmortem | [mentenanta](tutoriale/mentenanta.md) |
| Mentenanță | `/operare` | – | calendar | [mentenanta](tutoriale/mentenanta.md) |
| Actualizări | `/operare` | `dependency-audit` | Dependabot, npm-check-updates | [mentenanta](tutoriale/mentenanta.md) |

### 11. Lansare și creștere

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Performanță | `/core-web-vitals` | `performance-audit`, `next-performance`, `production-audit` | Lighthouse | [seo-si-lansare](tutoriale/seo-si-lansare.md) |
| SEO | `/seo` | `schema`, `seo-audit` | Search Console | [seo-si-lansare](tutoriale/seo-si-lansare.md) |
| Analytics | `/analytics-fara-cookies` | – | Umami | [seo-si-lansare](tutoriale/seo-si-lansare.md) |
| Teste A/B | `/ab-testing` | – | GrowthBook | [seo-si-lansare](tutoriale/seo-si-lansare.md) |
| Copywriting | `/copywriting` | `product-marketing` | – | [seo-si-lansare](tutoriale/seo-si-lansare.md) |
| Marketing | `/launch` | `product-marketing` | – | [seo-si-lansare](tutoriale/seo-si-lansare.md) |

### 12. Conținut și business

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| CMS | `/payload` | – | Payload 3 | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Panou de admin | `/payload` | – | Payload Admin | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| E-commerce | `/magazin-online` | `stripe-best-practices`, `plati-romania` | Stripe, Payload (pluginul de magazin e Beta) | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| Abonamente | `/stripe-best-practices` | `plati-romania` | Stripe Billing | [autentificare-si-plati](tutoriale/autentificare-si-plati.md) |
| Internaționalizare | `/web-i18n-next-intl` | – | next-intl | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |

### 13. Legal

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| GDPR | `/legal-ro` | – | registru de prelucrări în Markdown | [legal](tutoriale/legal.md) |
| Cookie-uri | `/legal-ro` | `analytics-fara-cookies` | vanilla-cookieconsent | [legal](tutoriale/legal.md) |
| Termeni | `/legal-ro` | – | șablon propriu | [legal](tutoriale/legal.md) |
| Politici | `/legal-ro` | – | șablon propriu | [legal](tutoriale/legal.md) |
| Licențe | `/legal-ro` | – | license-checker, THIRD_PARTY.md | [legal](tutoriale/legal.md) |

### 14. Proces

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Git | `/git-workflow-and-versioning` | – | Git, GitHub | [primul-site](tutoriale/primul-site.md) |
| Documentație | `/documentation-and-adrs` | `documentation` | Markdown | [mentenanta](tutoriale/mentenanta.md) |
| Management de proiect | `/planning-and-task-breakdown` | `site`, `toolkit`, `run-block` | listă de sarcini în docs/ | [primul-site](tutoriale/primul-site.md) |
| Predare către client | `/predare-client` | `documentation` | listă de predare în Markdown | [mentenanta](tutoriale/mentenanta.md) |
| Creare de skilluri | `/skill-creator` | `actualizeaza-stack` | – | [mentenanta](tutoriale/mentenanta.md) |

### 15. Nișe

| Element | Skill | Ajută și | Unealta | Tutorial |
|---|---|---|---|---|
| Jocuri în browser | `/phaser` (opțional) | – | Phaser | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Web3 | `/web3-sigur` (opțional) | – | viem, wagmi | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |
| Streaming audio/video | `/videojs` (opțional) | – | Video.js 10, HLS | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Extensii de browser | `/chrome-extension` (opțional) | `wxt-docs` | WXT | [frontend-si-animatii](tutoriale/frontend-si-animatii.md) |
| Date geospațiale | `/maplibre` | – | MapLibre, PMTiles, PostGIS | [backend-si-baza-de-date](tutoriale/backend-si-baza-de-date.md) |

<!-- /tabel -->

## Ce e bine să știi

- Skillurile nu impun un stil, o paletă sau o singură tehnologie. Le alegi la fiecare site.
- Auditurile găsesc multe probleme, nu pe toate. „Nicio problemă găsită” nu înseamnă „sigur”.
- Textele legale făcute cu `/legal-ro` sunt ciorne. Le verifică un avocat.
- Skillurile externe pot rula comenzi în proiectul tău. Claude Code cere voie înainte; citește ce aprobi.
- Pentru date și conturi, `/planificare` alege între Supabase și Firebase după proiect, iar tu confirmi.
- Serverul MCP pentru Blender rulează cod Python fără izolare. Salvezi munca înainte și citești ce aprobi.
- Unelte și servicii externe (Supabase, Firebase, Vercel, Stripe) au conturi, limite și prețuri proprii.

## Pentru cine modifică stackul

```bash
node scripts/genereaza-docs.mjs    # rescrie tabelele din README, GHID și THIRD_PARTY
node scripts/verifica-repo.mjs     # skilluri, legături, listă, secrete
node scripts/test-instalator.mjs   # instalatorul, într-un folder temporar
```

Versiunile și corecturile skillurilor externe sunt în `stack.lock.json`. Categoriile și momentul folosirii sunt în `catalog.json`. `/actualizeaza-stack` face tot drumul, cu confirmarea ta.

## Licență

[MIT](LICENSE) pentru ce e scris aici. Skillurile externe păstrează licențele autorilor: [THIRD_PARTY.md](THIRD_PARTY.md).
