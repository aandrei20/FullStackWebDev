# Backup zilnic, criptat

Unde stau copiile: un spațiu privat care nu e la același furnizor cu baza, de exemplu Cloudflare R2 (10 GB gratuiți).

Criptarea se face cu `age` (https://github.com/FiloSottile/age). Pe calculatorul tău rulezi `age-keygen -o cheie-backup.txt`. **Cheia privată rămâne la tine**, în managerul de parole. În GitHub pui doar cheia publică: dacă cineva sparge contul GitHub, nu poate citi copiile.

Secrete în GitHub, Settings, Secrets and variables, Actions: `SUPABASE_DB_URL` (adresa „Session pooler”, pentru că serverele GitHub nu au IPv6), `AGE_PUBLIC_KEY`, `R2_ENDPOINT`, `R2_BUCKET`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` (o cheie R2 cu acces doar la acest spațiu).

`.github/workflows/backup.yml`:

```yaml
name: backup
on:
  schedule: [{ cron: "17 2 * * *" }]
  workflow_dispatch:
permissions: {}
concurrency: backup
jobs:
  copie:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: supabase/setup-cli@v2   # fixează-l pe commit, vezi mai jos
      - name: Copiază, criptează, urcă
        env:
          DB: ${{ secrets.SUPABASE_DB_URL }}
          CHEIE: ${{ secrets.AGE_PUBLIC_KEY }}
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          AWS_DEFAULT_REGION: auto
        run: |
          set -euo pipefail
          sudo apt-get install -y -qq age
          mkdir copie && cd copie
          supabase db dump --db-url "$DB" -f roluri.sql --role-only
          supabase db dump --db-url "$DB" -f schema.sql
          supabase db dump --db-url "$DB" -f date.sql --use-copy --data-only
          test "$(stat -c%s date.sql)" -gt 1000   # o copie goală e o eroare, nu un succes
          fisier="baza-$(date -u +%Y%m%d-%H%M).tar.gz.age"
          tar cz ./*.sql | age -r "$CHEIE" -o "../$fisier"
          cd .. && aws s3 cp "$fisier" "s3://${{ secrets.R2_BUCKET }}/zilnic/" --endpoint-url "${{ secrets.R2_ENDPOINT }}"
```

- Acțiunile din afară se fixează pe commit: `uses: supabase/setup-cli@<sha> # v2`. Dependabot le ține la zi.
- GitHub oprește programările după 60 de zile fără activitate în repo-urile publice. Un monitor de tip „heartbeat” te anunță când copia nu mai vine.
- Păstrare: reguli de expirare în R2, de exemplu 7 zile pentru `zilnic/`. Copiile săptămânale și lunare merg în alte foldere.

## Restaurarea de probă, o dată la trei luni

Într-un proiect Supabase **nou și gol** sau într-o bază locală:

```bash
age -d -i cheie-backup.txt baza-20261224-0217.tar.gz.age | tar xz
psql --single-transaction --variable ON_ERROR_STOP=1 \
  --file roluri.sql --file schema.sql \
  --command 'SET session_replication_role = replica' \
  --file date.sql --dbname "$ADRESA_BAZEI_DE_PROBA"
```

Verifici de două ori că adresa e a bazei de probă. Apoi compari numărul de rânduri cu producția, pornești aplicația pe ea și notezi data și durata în `docs/operare.md`.

Documentație: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore · https://developers.cloudflare.com/r2/ · https://docs.github.com/en/actions/reference/security/secure-use
