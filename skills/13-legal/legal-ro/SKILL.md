---
name: legal-ro
description: "Legal în România: GDPR, cookie-uri, termeni, politici, ANPC, licențe de cod, fonturi și imagini. Nu înlocuiește un avocat."
---

# Legal în România

**Produce ciorne pe care le verifică un avocat înainte de publicare.** Nu declară un site „conform” și nu inventează datele firmei.

Reguli de lucru:

1. Ce lipsește se marchează `[DE COMPLETAT: …]`. Ce e nesigur se marchează `[DE VERIFICAT DE JURIST: …]`. Site-ul nu se lansează cât timp există marcaje.
2. Pornești de la **ce face site-ul cu adevărat**: citești codul, formularele, scripturile externe, tabelele. Nu de la un model copiat.
3. Legile se schimbă. Verifici starea la zi la sursele oficiale de mai jos, înainte de fiecare proiect.

| Subiect | Fișier |
|---|---|
| GDPR: ce date, de ce, cât timp, cu cine | [references/gdpr.md](references/gdpr.md) |
| cookie-uri și banner | [references/cookies.md](references/cookies.md) |
| termeni, retur, ANPC, politici | [references/termeni-si-politici.md](references/termeni-si-politici.md) |
| licențe de cod, fonturi, imagini, 3D, muzică | [references/licente.md](references/licente.md) |

## Ce îi trebuie fiecărui site

| | Prezentare | Formular sau cont | Magazin |
|---|---|---|---|
| Datele firmei (denumire, CUI, nr. la registru, sediu, contact) | da | da | da, vizibile înainte de comandă |
| Politică de confidențialitate | dacă strânge orice date, inclusiv loguri | da | da |
| Politică de cookie-uri | dacă folosește | dacă folosește | dacă folosește |
| Banner cu acord | doar dacă există ceva neesențial | la fel | la fel |
| Termeni și condiții | opțional | recomandat | da |
| Livrare, retur, garanție, funcție de retragere | nu | nu | da |
| Link ANPC și pictograma SAL | nu | dacă vinde servicii consumatorilor | da |

## Starea regulilor, decembrie 2026

| Temă | Ce se aplică | Sursă |
|---|---|---|
| Platforma europeană SOL (ODR) | **închisă** din 20 iulie 2025. Linkul și pictograma se scot de pe site | [Regulamentul (UE) 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228/oj/eng) |
| ANPC SAL | rămâne | https://www.anpc.ro/sal |
| Funcție de retragere în site | obligatorie din 19 iunie 2026 la contractele încheiate online cu consumatori | [Directiva (UE) 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng), OUG 18/2026 |
| Informații noi înainte de contract (garanții, reparare, afirmații ecologice) | din 27 septembrie 2026 | [Directiva (UE) 2024/825](https://eur-lex.europa.eu/eli/dir/2024/825/oj/eng) |
| Cookie-uri | acord **înainte** pentru tot ce nu e strict necesar | Legea 506/2004 |
| Accesibilitate | comerțul electronic, din 28 iunie 2025; microîntreprinderile care prestează servicii sunt scutite | [Legea 232/2022](https://legislatie.just.ro), [Directiva (UE) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj) |
| Date personale | GDPR și Legea 190/2018 | https://www.dataprotection.ro |
| Comerț electronic, contracte la distanță | Legea 365/2002, OUG 34/2014 | https://legislatie.just.ro |

## Capcane

- Politică luată de pe alt site: descrie alte servicii și poate fi a altcuiva.
- „Site conform GDPR” scris ca reclamă.
- Bifă de acord precompletată sau un singur acord pentru termeni și newsletter.
- Hartă, video sau font de la terți încărcate înainte de acord.
- Scutirea de microîntreprindere presupusă, nu verificată.

## Verificare

- Caută `[DE COMPLETAT` și `[DE VERIFICAT` în proiect: zero rezultate la lansare.
- Fiecare serviciu extern din cod apare în politică și fiecare serviciu din politică există în cod.
- Prima vizită, în fereastră privată: niciun cookie și nicio cerere neesențială înainte de acord.
- Numele avocatului și data verificării sunt notate în `docs/legal.md`.
