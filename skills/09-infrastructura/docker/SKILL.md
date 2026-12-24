---
name: docker
description: x
---

# Docker

Cuprins peste trei skilluri oficiale Docker. Docker e opțional: pe Vercel și Cloudflare nu ai nevoie de el. Îți trebuie pentru un VPS (de exemplu cu Coolify) sau pentru Supabase rulat local.

| Ai nevoie de | Citește |
|---|---|
| primul Dockerfile, `.dockerignore`, utilizator fără drepturi | [docker-project-foundations](references/docker-project-foundations/ghid.md) |
| imagini mici, build în etape, cache | [docker-build-strategies](references/docker-build-strategies/ghid.md) |
| mai multe servicii împreună, volume, verificări de stare | [docker-compose-patterns](references/docker-compose-patterns/ghid.md) |

## Dockerfile pentru Next.js

În `next.config.ts` pui `output: "standalone"`. Apoi:

```dockerfile
FROM node:24-alpine AS dependente
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:24-alpine AS build
WORKDIR /app
COPY --from=dependente /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:24-alpine AS rulare
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

`.dockerignore`: `node_modules`, `.next`, `.git`, `.env*`.

## Capcane

- **`NEXT_PUBLIC_*` se fixează la build**, nu la pornire. Secretele nu se dau prin `ARG`: rămân în istoricul imaginii.
- **Fără `HOSTNAME=0.0.0.0`** aplicația pornește, dar nu răspunde din afara containerului.
- **`localhost` din container** e containerul. Spre calculatorul tău: `host.docker.internal`.
- **`docker compose down -v` șterge volumele**, deci și baza de date. Cere confirmare înainte.

Documentație: https://nextjs.org/docs/app/api-reference/config/next-config-js/output · https://docs.docker.com/build/building/best-practices/

## Verificare

```bash
docker build -t site . && docker run --rm -p 3000:3000 --env-file .env.production.local site
docker run --rm site id -un
docker history site --no-trunc | grep -iE "key|secret|token|password"
```

Pagina răspunde la `http://localhost:3000`, a doua comandă afișează `node`, a treia nu găsește nimic.
