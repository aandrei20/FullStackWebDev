---
name: concept-vizual
description: "Pas obligatoriu înainte de orice cod de interfață: concept vizual original, referințe, semnătură, paletă, tipografie, mișcare."
---

# Concept vizual

Un site arată generic când stilul se alege înaintea subiectului. Aici subiectul decide. Nu scrii cod de interfață până nu există `docs/concept.md`, confirmat de utilizator.

Skillul nu impune un stil, o paletă sau un font. Dacă utilizatorul are deja o identitate (logo, culori, manual de brand), pornești de la ea și sari peste ce e deja hotărât.

## Pasul 1: subiectul, nu stilul

Răspunzi în scris, cu fapte din brief:

1. Ce face firma sau produsul, concret, cu mâinile?
2. Ce obiecte, unelte, materiale, locuri, sunete, documente apar în munca asta?
3. Ce știe un om din domeniu și un străin nu?
4. Ce trebuie să simtă și să facă vizitatorul în primele 10 secunde?
5. Cum arată toți concurenții? Notezi 5 lucruri comune. Pe acelea **nu** le repeți.

Exemplu: un atelier de restaurat mobilă are straturi de lac, fișe de comandă, șabloane de carton, timp de uscare, inele de creștere. „Lemn, cald, artizanal” e un clișeu; „straturile pe care le dai jos ca să ajungi la original” e o idee.

## Pasul 2: trei direcții diferite

Fiecare direcție pornește din alt răspuns de la pasul 1. Pentru fiecare scrii:

- **Metafora**, într-o propoziție.
- **Semnătura**: un singur moment pe care vizitatorul îl ține minte. Restul paginii e liniștit.
- **Structura** care vine din metaforă, nu din șablonul „hero, trei carduri, testimoniale”.
- **Imaginea**: fotografie, ilustrație, 3D, tipografie sau date reale. Ce arată exact.
- **Ce nu facem** în direcția asta.

**Testul înlocuirii:** pui numele unui concurent pe pagină. Dacă totul se potrivește la fel de bine, direcția e generică și se rescrie.

## Pasul 3: referințe

3 până la 5 referințe, din care cel puțin două din afara webului sau din altă industrie. Din fiecare iei **o singură idee**, scrisă ca principiu („indicele stă pe margine, ca la cărțile tehnice”), nu ca înfățișare. Nu copiezi o compoziție, un font plătit sau imagini.

| Sursă | Bună pentru |
|---|---|
| https://www.awwwards.com · https://www.cssdesignawards.com | nivelul de execuție |
| https://www.siteinspire.com · https://godly.website | direcții, filtrate pe domeniu |
| https://tympanus.net/codrops/ | cum se construiește un efect |
| https://fontsinuse.com | perechi de fonturi în folosire reală |
| https://www.rijksmuseum.nl/en/rijksstudio · https://www.metmuseum.org/art/collection | arhive cu imagini în domeniul public (verifici fiecare imagine) |
| https://mobbin.com (parțial plătit) | fluxuri de aplicații |

Dacă ai browser, te uiți la referințe. Dacă nu, spui ce nu ai putut vedea și nu descrii din memorie.

## Pasul 4: sistemul

Pentru direcția aleasă:

- **Culoare:** 4 până la 6 culori cu rol (fundal, suprafață, text, text secundar, accent, eroare), în OKLCH. Contrast de cel puțin 4,5:1 la text și 3:1 la text mare și elemente de interfață. Detalii: `better-colors`.
- **Tipografie:** un font cu caracter pentru titluri și unul foarte lizibil pentru text, sau unul singur, folosit bine. Verifici **ș și ț cu virgulă** și licența pentru web. Detalii: `better-typography`.
- **Spațiu și formă:** scara de spațiere, raza colțurilor, linii sau umbre, nu toate.
- **Mișcare:** rolul ei (orientează, răspunde, povestește) și cadrul static: cum arată pagina cu mișcarea oprită. Unealta o alege `miscare-3d`.
- **Vocea:** trei exemple reale: titlul principal, un buton, un mesaj de eroare.

## Pasul 5: critica înainte de cod

Treci prin listă și rescrii ce pică:

- [ ] Trece testul înlocuirii?
- [ ] Un singur moment-semnătură?
- [ ] Evită combinațiile care se văd peste tot: degradeu mov-albastru, carduri identice cu iconiță, sticlă mată peste tot, fundal crem cu serife și accent teracotă, fundal negru cu un singur neon? Oricare e permisă dacă vine din subiect, iar motivul e scris.
- [ ] Funcționează pe un telefon de 360 px, fără hover?
- [ ] Mesajul principal se înțelege cu mișcarea și imaginile oprite?
- [ ] Imaginile există sau știm cine le face? Fără poze inventate cu „echipa” sau clienți. De unde iei poze, sunete și modele libere și cum notezi licența: [references/resurse-libere.md](references/resurse-libere.md).

## Ce scrii

`docs/concept.md`: subiectul, cele trei direcții cu recomandarea ta și motivul, referințele cu ideea luată din fiecare, sistemul, ce nu facem. Apoi **te oprești și ceri alegerea utilizatorului**. Dacă a spus dinainte să continui singur, alegi tu, notezi motivul și mergi mai departe.

Valorile finale merg în `DESIGN.md` (culori, fonturi, spațiere, mișcare), fișierul citit de toate skillurile de interfață.

## Mai departe

`logo-design` (dacă lipsește logoul) → `prototype` (două sau trei variante reale ale primului ecran) → `frontend-design` și `shadcn` (construcție) → `miscare-3d`.

## Verificare

Un om care nu știe proiectul vede primul ecran 5 secunde și spune ce face firma. Compari pagina construită cu `docs/concept.md`: semnătura există, lista „ce nu facem” e respectată.
