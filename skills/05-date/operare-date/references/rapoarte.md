# Rapoarte

Cifrele se calculează în SQL, o singură dată, într-un singur loc. Dacă „vânzări” se calculează în două feluri, două ecrane vor arăta sume diferite.

```sql
create view raport_vanzari_zilnice with (security_invoker = true) as
select (platita_la at time zone 'Europe/Bucharest')::date as zi,
       count(*) as comenzi,
       sum(total_bani) as total_bani
from comenzi
where stare in ('platita', 'expediata', 'livrata')
group by 1;
```

- **`security_invoker = true`** face ca vederea să respecte RLS. Fără el, oricine o citește vede tot.
- **Fusul orar e scris explicit.** Baza lucrează în UTC, iar o comandă de la 00:30 ar cădea în ziua greșită.
- **Zilele fără vânzări** apar cu `generate_series`, altfel graficul minte.

Interogare lentă: întâi index, apoi o vedere materializată reîmprospătată cu `pg_cron`. Vederile materializate **nu respectă RLS**: stau într-o schemă neexpusă (de exemplu `intern`) și se citesc doar de pe server.

## PDF

`@react-pdf/renderer`, pe server, fără browser. Fontul trebuie înregistrat și să aibă ș și ț, altfel apar pătrate goale:

```tsx
import { Document, Font, Page, renderToBuffer, StyleSheet, Text } from "@react-pdf/renderer";
import path from "node:path";

Font.register({ family: "Text", src: path.join(process.cwd(), "fonts/fontul-tau.ttf") });
const s = StyleSheet.create({ pagina: { padding: 40, fontFamily: "Text", fontSize: 11 }, titlu: { fontSize: 18, marginBottom: 12 } });

export async function raportPdf(titlu: string, randuri: string[]) {
  return renderToBuffer(<Document title={titlu} language="ro"><Page size="A4" style={s.pagina}><Text style={s.titlu}>{titlu}</Text>{randuri.map((r) => <Text key={r}>{r}</Text>)}</Page></Document>);
}
```

Un PDF generat nu e o factură fiscală. Pentru facturi: `plati-romania`.

## Verificare

Aduni manual comenzile dintr-o zi și compari cu raportul. Încerci o comandă la 23:59 și una la 00:01, ora României. Un utilizator fără drepturi primește un raport gol sau refuz.

Documentație: https://www.postgresql.org/docs/current/sql-createview.html · https://react-pdf.org/fonts
