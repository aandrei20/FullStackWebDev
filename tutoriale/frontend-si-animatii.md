# Frontend și animații

Ai un site care pornește cu `npm run dev`. Aici îi adaugi formulare, mișcare, limbi și funcții de aplicație.

## Regula de aur

Întâi pagina merge **fără** mișcare. Apoi adaugi mișcare care ajută: arată ce s-a schimbat sau conduce privirea. Tot ce se mișcă are o variantă pentru oamenii care au cerut mai puțină mișcare din setările dispozitivului.

## Formulare

```
/stare-si-formulare formular de contact: nume, email, mesaj. Arată erorile sub câmp și un mesaj după trimitere.
```

**Verifici:** trimiți gol, cu email greșit, apoi corect; apeși repede de două ori pe buton. Trebuie să primești un singur mesaj.

Același skill se ocupă de **stare**: filtrele stau în adresa paginii (le poți trimite cuiva), coșul rămâne după reîncărcare.

## Să arate bine pe orice ecran

`/better-layout` pentru spațiere și grile, `/mobile-native` pentru atingere, crestătura telefonului și tastatură. Verifici cu `/responsive-audit`.

## Animații

Începi mereu cu:

```
/miscare-3d vreau ca imaginile din galerie să apară pe rând la derulare, discret
```

`/miscare-3d` alege unealta cea mai ușoară. Are 33 de fișiere cu rețete rulate în browser. Dacă vrei să răsfoiești mai multe efecte, `/frontend-atlas` are peste 460.

| Vreau | Ce se folosește de obicei |
|---|---|
| efect la trecerea cu mouse-ul, apariție simplă | CSS, fără bibliotecă |
| listă care se rearanjează, ferestre | Motion |
| poveste legată de derulare | GSAP, cu `/gsap` |
| derulare lină | `/lenis` |
| trecere animată între pagini | `/react-view-transitions` |
| ilustrație animată din After Effects | Lottie |

Cere un **singur moment memorabil** pe pagină. Dacă totul se mișcă, nimic nu iese în evidență.

**Verifici:**

1. `/review-animations`.
2. Pe telefon: derularea trebuie să rămână lină.
3. Cu mișcare redusă: Windows → Setări → Accesibilitate → Efecte vizuale → oprești efectele de animație. macOS → Setări sistem → Accesibilitate → Afișaj → Reduce mișcarea. Reîncarci pagina: conținutul e tot acolo, dar stă pe loc.

## Accesibilitate

```
/better-accessibility verifică pagina de contact
```

Test simplu, făcut de tine: treci prin pagină doar cu tasta Tab. Vezi mereu unde ești? Poți trimite formularul fără mouse? Un link apăsat se deschide cu Enter?

## Alte browsere

„Pe iPhone nu merge” → `/compatibilitate-browsere descrie problema`. Verifică pe motoarele Chrome, Firefox și Safari. Simularea nu înlocuiește un iPhone adevărat: roagă un prieten să încerce.

## Mai multe limbi

```
/web-i18n-next-intl română și engleză, cu adrese /ro și /en
```

**Cere-l devreme.** Adăugat la final, înseamnă să treci prin fiecare text. Traducerile le citește un om.

## Site instalabil și notificări

`/pwa` face site-ul instalabil pe telefon, cu o pagină pentru lipsa internetului. Notificările se cer **după** ce omul a făcut ceva, nu la prima vizită. Pe iPhone merg doar dacă site-ul e pus pe ecranul principal.

## Proiecte speciale

Se instalează la cerere, din folderul stackului: `node scripts/stack.mjs instaleaza --doar phaser,videojs`.

| Vrei | Skill |
|---|---|
| joc 2D în browser | `/phaser` |
| player video sau audio, cu subtitrări | `/videojs` |
| extensie de browser | `/chrome-extension`, plus `/wxt-docs` dacă folosești WXT |

## Dacă ceva nu merge

| Ce vezi | Cauza obișnuită |
|---|---|
| elementul sare la încărcare | animația pornește după ce pagina s-a afișat; ceri starea inițială din CSS |
| textul nu se vede deloc fără JavaScript | conținutul pornește invizibil; ceri să fie vizibil implicit |
| derularea se blochează pe telefon | prea multe elemente mari animate sau `blur`; ceri bugetul din `/miscare-3d` |
| „Hydration failed” | ceva diferă între server și browser (dată, număr la întâmplare); dai mesajul lui Claude |

Mai departe: [3D](3d.md).
