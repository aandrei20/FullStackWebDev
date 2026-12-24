# Licențe

## Cod

| Licență | Poți folosi comercial | Ce trebuie să faci |
|---|---|---|
| MIT, BSD, ISC | da | păstrezi textul licenței și autorul |
| Apache-2.0 | da | la fel, plus `NOTICE` și marcarea fișierelor modificate |
| MPL-2.0 | da | publici modificările făcute în fișierele ei |
| LGPL | de obicei da | verifici cum e legată biblioteca |
| GPL | atenție | dacă distribui programul, distribui și codul lui |
| AGPL | **atenție mare** | obligația apare și când oferi programul ca serviciu online |
| „source available”, BUSL, SSPL | citești textul | nu sunt open-source |
| **fără licență** | **nu** | „public pe GitHub” nu înseamnă liber de folosit |

```bash
npx license-checker-rseidelsohn@5 --production --summary
npx license-checker-rseidelsohn@5 --production --excludePackages "" --failOn "GPL-2.0;GPL-3.0;AGPL-3.0"
```

Prima comandă dă numărul pe tipuri. A doua se oprește cu eroare la o licență interzisă și poate intra în CI.

## Fonturi

- SIL Open Font License: web și comercial, da. Nu vinzi fontul separat.
- Google Fonts: le pui prin `next/font`, care le găzduiește local. Încărcarea de pe serverele Google trimite IP-ul vizitatorului.
- Fonturi plătite: licența „desktop” nu include web-ul. Verifici numărul de afișări permis.
- Fonturile din Windows sau macOS nu se copiază pe site.

## Imagini, video, muzică, modele 3D

| Marcaj | Înseamnă |
|---|---|
| CC0 | liber |
| CC BY | liber, cu autorul și linkul scrise vizibil |
| CC BY-SA | ce derivi din ea are aceeași licență |
| CC BY-**NC** | **nu** pe site comercial |
| CC BY-**ND** | nu o modifici, nici prin decupare |
| „editorial use” | nu în reclamă |

- Persoanele din fotografii: ai nevoie și de acordul lor, nu doar de al fotografului.
- Logo-ul altei firme: „au ales produsul nostru” cere permisiunea ei.
- Imagini generate cu AI: citești termenii uneltei. În multe țări nu există drept de autor pe ele, deci nu ai exclusivitate.
- Muzica din rețele sociale nu are licență pentru site.

## `THIRD_PARTY.md`

Un rând pentru fiecare lucru care nu e al tău: nume, autor, sursă, licență, unde e folosit, data. Pentru fonturi și imagini păstrezi și dovada (captură sau factură) în `docs/legal/`.

Licența propriului proiect: https://choosealicense.com. Codul făcut pentru un client trece la client doar dacă scrie în contract.

## Verificare

Alegi la întâmplare zece imagini și toate fonturile de pe site: pentru fiecare găsești rândul din `THIRD_PARTY.md`. Verificarea de licențe din CI trece.

Surse: https://spdx.org/licenses/ · https://openfontlicense.org · https://creativecommons.org/share-your-work/cclicenses/
