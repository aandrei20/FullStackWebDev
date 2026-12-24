# Căutare în Postgres, în română

Ajunge pentru zeci de mii de rânduri, fără alt server. Codul SQL de mai jos a fost rulat.

Probleme specifice limbii române: oamenii scriu fără diacritice, iar în texte există și `ş ţ` cu sedilă (greșite) pe lângă `ș ț` cu virgulă.

```sql
create extension if not exists unaccent;
create extension if not exists pg_trgm;

-- unaccent() nu e „immutable”, deci nu poate intra direct într-o coloană generată.
-- Funcția fixează dicționarul, iar căutarea lui se face explicit.
create or replace function public.simplu(t text) returns text
language sql immutable parallel safe strict
set search_path = public, extensions, pg_catalog
as $$ select lower(unaccent('unaccent'::regdictionary, translate(t, 'şţŞŢ', 'șțȘȚ'))) $$;

create table produse (
  id uuid primary key default gen_random_uuid(),
  nume text not null,
  descriere text not null default '',
  cautare tsvector generated always as (
    setweight(to_tsvector('romanian', public.simplu(nume)), 'A') ||
    setweight(to_tsvector('romanian', public.simplu(descriere)), 'B')
  ) stored
);
create index produse_cautare on produse using gin (cautare);
create index produse_nume_trgm on produse using gin (public.simplu(nume) gin_trgm_ops);
```

Interogarea caută după cuvinte și, pentru litere greșite, după asemănarea cu un cuvânt din nume. Pragul implicit (0,6) e prea strict pentru cuvinte scurte, de aceea funcția îl coboară.

```sql
create or replace function public.cauta_produse(termen text)
returns table (id uuid, nume text, scor real)
language sql stable
set search_path = public, extensions, pg_catalog
set pg_trgm.word_similarity_threshold = 0.4
as $$
  with q as (select public.simplu(left(termen, 100)) as t)
  select p.id, p.nume,
         ts_rank_cd(p.cautare, websearch_to_tsquery('romanian', q.t)) + word_similarity(q.t, public.simplu(p.nume))
  from produse p, q
  where p.cautare @@ websearch_to_tsquery('romanian', q.t) or q.t <% public.simplu(p.nume)
  order by 3 desc, p.id
  limit 20;
$$;
```

Din Drizzle: ``db.execute(sql`select * from cauta_produse(${termen})`)``.

În Supabase, extensiile stau de obicei în schema `extensions`, de aceea apare în `search_path`.

## Reguli

- `websearch_to_tsquery` acceptă orice text scris de om. `to_tsquery` dă eroare la text liber.
- Textul căutat trece ca parametru, niciodată lipit în SQL.
- În interfață: așteaptă 250 ms după ultima tastă, anulează cererea veche, pune termenul în URL.
- Rezultatul gol propune ceva: „Niciun rezultat pentru…”, plus categoriile populare.

## Când nu mai ajunge

- Căutare după sens („ceva cald pentru iarnă”): `pgvector`, https://supabase.com/docs/guides/ai/semantic-search
- Filtre multe cu numărători, sute de mii de produse, răspuns la fiecare tastă: Meilisearch, https://www.meilisearch.com/docs

## Verificare

Caută „scaun”, „scaune”, „scăun”, „masa” și „masă”, „ştiinţă” și „știință”, „scaum” (literă greșită). Două litere inversate („scuan”) nu se găsesc: e limita metodei. `explain analyze` arată folosirea indexului GIN pe un tabel cu date realiste.

Documentație: https://www.postgresql.org/docs/current/textsearch.html · https://www.postgresql.org/docs/current/pgtrgm.html
