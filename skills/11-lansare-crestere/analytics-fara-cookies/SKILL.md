---
name: analytics-fara-cookies
description: "Analytics fără cookie-uri cu Umami: evenimente, obiective, pâlnii, legătura cu GDPR."
---

# Analytics fără cookie-uri

## Întâi planul, apoi scriptul

Scrii în `docs/masurare.md`:

1. **O întrebare** la care vrei răspuns: „De unde vin cei care cer ofertă?”
2. **3 până la 5 evenimente** legate de scopul site-ului. Mai multe nu se citesc.
3. **Ce faci** dacă cifra e mică. Dacă nu faci nimic, evenimentul nu are rost.

| Eveniment | Când se trimite | Proprietăți |
|---|---|---|
| `oferta_trimisa` | după răspunsul reușit al serverului | `serviciu` |
| `cos_adaugat` | la adăugare | `categorie` |
| `plata_inceputa` | la deschiderea plății | fără |

Nume: litere mici, `obiect_actiune`, neschimbate după lansare. Vânzările reale se numără din baza de date, nu din analytics: o parte din vizitatori blochează scripturile.

## Umami

Licență MIT, fără cookie-uri. Două variante:

- **Cloud:** gratuit pentru un site și 100.000 de evenimente pe lună (https://umami.is/pricing). Alegi regiunea UE.
- **Pe serverul tău:** nelimitat. Cere un Postgres. Ghid: https://docs.umami.is/docs/install. Schimbi imediat parola implicită a contului `admin`.

`componente/statistici.tsx`

```tsx
import Script from "next/script";

export function Statistici() {
  const id = process.env.NEXT_PUBLIC_UMAMI_ID, src = process.env.NEXT_PUBLIC_UMAMI_SRC;
  if (!id || !src) return null; // lipsesc în dezvoltare și pe adresele de probă
  return <Script src={src} data-website-id={id} data-domains={process.env.NEXT_PUBLIC_DOMENIU} data-do-not-track="true" data-exclude-search="true" strategy="afterInteractive" />;
}
```

`lib/masoara.ts`

```ts
type Evenimente = {
  oferta_trimisa: { serviciu: string };
  cos_adaugat: { categorie: string };
  plata_inceputa: undefined;
};
declare global { interface Window { umami?: { track(nume: string, date?: Record<string, string>): void } } }

export function masoara<K extends keyof Evenimente>(nume: K, ...date: Evenimente[K] extends undefined ? [] : [Evenimente[K]]) {
  try { window.umami?.track(nume, date[0]); } catch { /* statistica nu are voie să strice pagina */ }
}
```

Dacă ai o politică de securitate a conținutului (CSP), adaugi domeniul Umami la `script-src` și `connect-src`.

**Pâlnia** (din câți intră, câți ajung la fiecare pas) și obiectivele se fac din interfața Umami, în Reports.

## Legătura cu GDPR

- **„Fără cookie-uri” nu înseamnă automat „fără consimțământ”.** Ghidul EDPB 2/2023 privește și citirea altor informații din dispozitiv. Concluzia pentru site-ul tău o confirmă un jurist.
- În politica de confidențialitate scrii ce unealtă folosești, ce colectează, unde stau datele și cât timp.
- **Nicio dată personală în evenimente sau în adrese:** fără email, nume, id de comandă, text căutat. `data-exclude-search` scoate parametrii din adresă.
- Google Analytics și pixelii de reclamă cer acord **înainte** de încărcare. Bannerul: `legal-ro`.

## Teste A/B

O variantă ținută minte între vizite cere stocare în browser, deci, prudent, acord. Alternative: împărțirea după contul autentificat sau comparație înainte și după. Sub câteva mii de vizitatori pe variantă nu iese un răspuns de încredere. Detalii: `ab-testing`.

## Capcane

- Evenimentul trimis la apăsarea butonului, nu la reușită: numeri și erorile.
- Propriile vizite umflă cifrele. În consola browserului: `localStorage.setItem("umami.disabled", 1)`.
- Comparația cu o altă unealtă: cifrele nu se potrivesc niciodată exact.

## Verificare

1. Deschizi site-ul de producție și faci acțiunea: evenimentul apare în Umami, la Realtime.
2. DevTools, Application, Cookies: nimic de la Umami.
3. DevTools, Network: cererea nu conține email, nume sau parametri personali.
4. Cu un blocant de reclame pornit, site-ul merge la fel.

Documentație: https://docs.umami.is/docs/track-events · https://docs.umami.is/docs/tracker-configuration · https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en
