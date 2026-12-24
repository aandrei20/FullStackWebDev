---
name: operare-date
description: "Backup și restaurare testată pentru Supabase, import și export CSV/Excel, rapoarte SQL."
---

# Operarea datelor

| Subiect | Fișier |
|---|---|
| backup zilnic criptat, restaurare de probă | [references/backup.md](references/backup.md) |
| import și export CSV, Excel | [references/import-export.md](references/import-export.md) |
| rapoarte și PDF | [references/rapoarte.md](references/rapoarte.md) |

## Regula de bază

Înainte de orice ștergere sau migrare pe date reale: **backup restaurat de probă, numărul de rânduri afectate, SQL-ul arătat, confirmarea utilizatorului.** Un backup care nu a fost restaurat niciodată e o presupunere.

## Migrări: o singură sursă de adevăr

Schema se schimbă doar în Drizzle, iar pe bază o aplică doar Supabase CLI. Două unelte care migrează aceeași bază se contrazic mai devreme sau mai târziu.

```bash
npx supabase init                                      # o singură dată, la proiect nou: creează folderul supabase/
npx drizzle-kit generate                               # SQL-ul, din schema TypeScript
npx supabase migration new adauga_telefon              # creează un fișier gol, în care pui SQL-ul generat
npx supabase db reset --local                          # aplică totul de la zero, LOCAL (cere Docker)
npx supabase db push --dry-run                         # ce s-ar aplica pe baza de la distanță
npx supabase db push                                   # aplică, după confirmare
npx supabase db advisors --local                       # lipsuri de RLS, indexuri
```

- `db reset` șterge baza **locală**. Cu `--linked` o șterge pe cea reală: nu îl folosești niciodată așa.
- `drizzle-kit push` și `drizzle-kit migrate` nu se folosesc pe aceeași bază.
- Cum schimbi un tabel mare fără să blochezi site-ul: `postgres-database-migration`.

Un `DELETE` sau `UPDATE` manual se face așa:

```sql
begin;
select count(*) from comenzi where stare = 'test';   -- numărul așteptat
delete from comenzi where stare = 'test';            -- numărul raportat trebuie să fie același
rollback;                                            -- commit doar după ce cifrele se potrivesc
```

## Capcane

- **Planul gratuit Supabase nu are backup** și oprește proiectele nefolosite.
- **Fișierele din Storage nu sunt în copia bazei.** Se copiază separat.
- **Copia conține emailuri și parole criptate.** Nu ajunge în repo, nici măcar privat, nici ca artefact necriptat.
- **După o restaurare se refac ștergerile GDPR** cerute între timp.

## Verificare

Data ultimei restaurări reușite e scrisă în `docs/operare.md` și e mai nouă de trei luni. După restaurare compari numărul de rânduri pe tabelele principale și deschizi aplicația pe baza restaurată.

Documentație: https://supabase.com/docs/guides/platform/backups · https://supabase.com/docs/guides/deployment/database-migrations · https://orm.drizzle.team/docs/migrations
