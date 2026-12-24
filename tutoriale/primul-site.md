# Primul site de la zero

Construiești un site de prezentare cu trei pagini. Ai deja totul instalat ([Windows](instalare-windows.md), [macOS](instalare-macos.md), [Linux](instalare-linux.md)). Aici vezi ce se întâmplă în primele trei blocuri și ce să ceri.

## 1. Folderul

```
mkdir cafenea
cd cafenea
git init
claude
```

**Trebuie să vezi** Claude Code pornit în folderul `cafenea`. Numele are doar litere mici, cifre și cratime, altfel crearea proiectului e refuzată.

## 2. Cererea

```
/site prezentare pentru o cafenea de cartier din Cluj. Trei pagini: acasă, meniu, contact. Vreau ca omul să vină la noi, nu să comande online.
```

O cerere bună spune **cine** intră, **ce** trebuie să facă și **ce nu** vrei. Stilul îl alegi la pasul 4.

## 3. Planul

Claude scrie cerințele cu `/spec-driven-development`, apoi planul cu `/planificare`. Citește două lucruri:

- lista „nu facem”: dacă lipsește ceva important, spui acum;
- costurile: pentru un site de prezentare, doar domeniul ar trebui să coste.

Pentru o firmă care concurează cu altele, cere și cercetare: `/customer-research` (ce spun oamenii în recenzii) și `/competitor-profiling` cu adresele a două sau trei cafenele din oraș.

`/planificare` alege arhitectura și tehnologiile (de obicei Next.js pentru interfață, iar dacă ai date de salvat, Supabase sau Firebase, cu motivul alegerii), estimează timpul cu trei valori (bine, probabil, rău) și notează riscurile. `/planning-and-task-breakdown` împarte totul în sarcini mici, în `docs/`.

**Trebuie să vezi** `docs/spec.md`, `docs/plan.md` și `docs/site.md`. Răspunzi `da, mergem mai departe`.

Site-ul ăsta are un singur formular, care trimite un email. Dacă îl înlocuiești cu telefonul și harta, blocul de backend se sare, cu motivul scris în `docs/site.md`.

## 4. Designul

`/concept-vizual` îți propune trei direcții diferite. Alege una și spune ce ai lua din celelalte. Dacă toate seamănă între ele, spune: „sunt prea apropiate, vreau una complet diferită”.

| Vrei | Ceri |
|---|---|
| logo | `/logo-design cafeneaua se numește Colț`. Primești SVG, bun la orice mărime |
| să compari pe ecran | `/prototype două variante pentru primul ecran` |
| fonturi și mărimi | `/better-typography`. Verifică ș și ț: unele fonturi nu le au |
| paletă | `/better-colors`. Contrastul se măsoară, nu se ghicește |
| o părere despre meniu și drum | `/ux-heuristics` |

`/frontend-design` transformă direcția aleasă în interfață. Regulile vizuale rămân în `DESIGN.md`, iar componentele de bază vin din `/shadcn`: împreună formează design systemul site-ului.

## 5. Paginile

Claude creează proiectul și scrie paginile. Deschizi un al doilea terminal în același folder:

```
npm run dev
```

**Trebuie să vezi** `Local: http://localhost:3000`. Deschizi adresa.

Ceri schimbări mici, una câte una, și spui **unde** și **ce**:

- bine: „pe pagina de meniu, prețurile să fie aliniate la dreapta”;
- slab: „fă meniul mai frumos”.

Ce folosește Claude pe dedesubt: `/modern-web-guidance` pentru HTML și CSS, `/typescript-tailwind` pentru cod și stil, `/react-best-practices` pentru Next.js, `/shadcn` pentru componente.

## 6. Verificarea de pe telefon

În browser: F12, apoi iconița cu telefon. Alegi 390 px lățime. Treci prin toate paginile.

Apoi, în Claude Code: `/responsive-audit`. **Trebuie să vezi** `STATUS: PASS` în `docs/audit/frontend/responsive-audit.md`. La FAIL scrii `/frontend-fix`, apoi din nou auditul.

## 7. Salvezi

```
fă un commit cu mesaj clar
```

`/git-workflow-and-versioning` ține istoricul curat. Dacă strici ceva: „întoarce fișierul X cum era la ultimul commit”.

## Dacă ceva nu merge

| Ce vezi | Ce faci |
|---|---|
| pagină albă sau roșie cu eroare | copiezi textul erorii în Claude Code |
| „Module not found” | „lipsește un pachet, instalează-l și spune-mi de ce era nevoie de el” |
| Claude a schimbat prea mult | „anulează ultima modificare și fă doar X” |
| nu mai știi unde ești | `/toolkit` sau `/site continuă` |

Mai departe: [Frontend și animații](frontend-si-animatii.md) sau direct [Publicare și domeniu](publicare-si-domeniu.md).
