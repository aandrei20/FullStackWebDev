# Import și export

## Import CSV

Pași pentru om: alege fișierul, vede primele rânduri și erorile, confirmă, primește un raport. Nu scrii nimic în bază înainte de confirmare.

```bash
npm i csv-parse
```

`date/import-produse.ts`

```ts
import { parse } from "csv-parse/sync";
import { z } from "zod";

const Rand = z.object({
  cod: z.string().trim().min(1, { error: "Lipsește codul." }).max(50),
  nume: z.string().trim().min(1, { error: "Lipsește numele." }).max(200),
  pret: z.string().trim().regex(/^\d{1,7}([.,]\d{1,2})?$/, { error: "Prețul nu e un număr, de exemplu 12,50." })
    .transform((v) => { const [lei = "0", bani = ""] = v.split(/[.,]/); return Number(lei) * 100 + Number(bani.padEnd(2, "0")); }),
});
export type ProdusImportat = z.infer<typeof Rand>;
export type Raport = { bune: ProdusImportat[]; erori: { linie: number; mesaj: string }[] };

export function citesteProduse(octeti: Uint8Array): Raport {
  if (octeti.byteLength > 5_000_000) return { bune: [], erori: [{ linie: 0, mesaj: "Fișierul depășește 5 MB." }] };
  let text: string;
  try { text = new TextDecoder("utf-8", { fatal: true }).decode(octeti); }
  catch { text = new TextDecoder("windows-1250").decode(octeti); } // Excel vechi, în română
  const antet = text.slice(0, text.indexOf("\n"));
  const separator = antet.split(";").length > antet.split(",").length ? ";" : ",";
  let randuri: Record<string, string>[];
  try {
    randuri = parse(text, { bom: true, delimiter: separator, skip_empty_lines: true, columns: (c: string[]) => c.map((x) => x.trim().toLowerCase()) });
  } catch (e) {
    return { bune: [], erori: [{ linie: 0, mesaj: `Fișierul nu e un CSV corect: ${e instanceof Error ? e.message : ""}` }] };
  }
  const raport: Raport = { bune: [], erori: [] };
  const vazute = new Set<string>();
  randuri.forEach((r, i) => {
    const linie = i + 2; // prima linie e antetul
    const v = Rand.safeParse(r);
    if (!v.success) raport.erori.push({ linie, mesaj: v.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join(" ") });
    else if (vazute.has(v.data.cod)) raport.erori.push({ linie, mesaj: `Codul ${v.data.cod} apare de două ori.` });
    else { vazute.add(v.data.cod); raport.bune.push(v.data); }
  });
  return raport;
}
```

Scrierea: o singură tranzacție, `insert … on conflict (cod) do update`, în loturi de câte 500. Pentru zeci de mii de rânduri folosești varianta pe flux din `csv-parse` și un job.

## Export CSV pentru Excel în română

`date/export-csv.ts`

```ts
/** Excel execută celulele care încep cu = + - @. Le punem un apostrof în față, ca să rămână text. */
function celula(v: string | number | null): string {
  if (typeof v === "number") return String(v).replace(".", ",");
  let t = v ?? "";
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return /[";\n\r]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}

export function csv(antet: string[], randuri: (string | number | null)[][]): Response {
  const corp = "\uFEFF" + [antet, ...randuri].map((r) => r.map(celula).join(";")).join("\r\n"); // BOM: diacriticele apar corect
  return new Response(corp, { headers: {
    "content-type": "text/csv; charset=utf-8",
    "content-disposition": `attachment; filename="export-${new Date().toISOString().slice(0, 10)}.csv"`,
    "cache-control": "private, no-store",
  } });
}
```

Numerele de telefon cu `+40` primesc apostrof. E corect: altfel Excel le strică.

## Excel

`write-excel-file` și `read-excel-file` (MIT). **Nu `xlsx` din npm**: versiunea 0.18.5 are vulnerabilitățile CVE-2023-30533 și CVE-2024-22363, iar versiunile noi nu se mai publică acolo.

## Reguli

- Exportul verifică dreptul la fiecare cerere și conține doar câmpurile necesare. Un export cu date personale se notează: cine, când, ce.
- Peste 10.000 de rânduri: job, fișier privat, link care expiră în câteva ore.

## Verificare

Fișier cu `;` și cu `,`, cu diacritice, cu Windows-1250, cu un rând greșit, cu un cod dublat, gol și cu o celulă `=1+1`. Exportul deschis în Excel arată corect ș și ț, iar formula rămâne text.

Documentație: https://csv.js.org/parse/ · https://owasp.org/www-community/attacks/CSV_Injection
