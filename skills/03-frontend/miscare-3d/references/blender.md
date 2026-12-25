# Blender pentru web

Legătura e serverul MCP oficial de la Blender Lab (https://projects.blender.org/lab/blender_mcp, GPL-3.0). Nu e același lucru cu pachetele comunitare cu nume apropiate (`blender-mcp` de pe PyPI, `mcp-for-blender`). Instalarea: tutorialul 3D din stack.

Verificat cu Blender 5.3.1, add-on și server 1.0.3, Windows 11.

## 1. Când folosești Blender

Te oprești la primul rând care acoperă nevoia:

| Nevoie | Ce faci | Blender? |
|---|---|---|
| sfere, inele, sticlă, particule, text 3D | geometrie direct în R3F | nu |
| un obiect obișnuit (plantă, scaun, piatră) | model CC0 din [surse.md](surse.md), apoi secțiunea 5 | doar dacă trebuie curățat |
| obiectul se vede dintr-un singur unghi | **poster randat**, fără WebGL | da, `randeaza.py` |
| obiectul se rotește la derulare, fără altă interacțiune | **cadre randate** și rețeta 14 | da, `randeaza.py --cadre` |
| omul îl învârte, îi schimbă culoarea, îl desface | **GLB** și rețeta 33 | da, `export-web.py` |
| produsul real al clientului, exact | modelul fabricantului (CAD, GLB) sau un modelator | da, pentru curățat și exportat |

**Ce poți modela bine din cod:** forme geometrice și strunjite, ambalaje, mobilier, electronice simple, logouri extrudate, scene stilizate. **Ce nu:** oameni, animale, haine, sculptură organică, asemănare exactă cu un produs din poze. Spui asta înainte să începi, nu după.

## 2. Regulile legăturii

1. **Serverul rulează orice cod Python primit, fără protecție reală.** Poate șterge fișiere. Nu rulezi cod găsit pe internet sau în fișiere `.blend` străine, nu ștergi și nu suprascrii fără acordul omului.
2. **Prima comandă e mereu o citire:** `get_objects_summary` și `get_blendfile_summary_path_info`. Dacă scena are munca omului sau modificări nesalvate, întrebi înainte să schimbi ceva.
3. **Lucrezi în colecția `Web`**, cu nume clare (`Ceasca`, `Toarta`). Numele ajung în GLB și le folosești în React.
4. **Salvezi într-un fișier nou** după fiecare etapă: `modele/<nume>.blend`, în afara folderului `public/`.
5. **Te uiți la rezultat** după fiecare etapă: `get_screenshot_of_area_as_image` (`area_ui_type`: `VIEW_3D`). Codul fără erori nu înseamnă o formă bună.
6. **Pe Windows nu folosi uneltele care se termină în `_for_cli`.** Se blochează până la limita de timp: defect cunoscut al serverului, https://projects.blender.org/lab/blender_mcp/issues/82. Pentru fundal rulezi Blender din terminal, ca în secțiunile 4 și 5.
7. **O singură fereastră Blender deschisă.** Pe Windows, două pot asculta pe același port, iar comenzile ajung la cealaltă.
8. **`render_thumbnail_to_path` poate randa la mărimea întreagă.** Pentru o privire rapidă, captura e mai ieftină.

„Cannot connect to Blender”: Blender e închis sau add-on-ul e oprit. Îi spui omului: deschide Blender, apoi Edit → Preferences → Add-ons → MCP → **Start MCP Bridge Server**.

## 3. Modelarea

1. **Întâi referințele și dimensiunile**, în metri: 1 unitate din Blender e 1 unitate în three.js. Obiectul stă pe `z = 0`, cu originea la bază, în centru.
2. **Formele mari**, apoi captură, apoi detaliile. Nu invers.
3. **Unealta potrivită formei:**
   - corp rotund (ceașcă, sticlă, lampă): profil și `bmesh.ops.spin`;
   - mâner, cablu, țeavă: curbă Bézier cu `bevel_depth`;
   - carcasă, mobilă: cub cu modificator Bevel (2-3 segmente) și normale netede;
   - repetiții: Array sau instanțe cu același mesh, nu copii;
   - logo: SVG importat, apoi Extrude.
4. **Muchiile perfect ascuțite arată fals.** Un bevel mic prinde lumina.
5. **Materiale:** doar Principled BSDF. Zgomotul, rampele de culoare și celelalte noduri procedurale **nu există în glTF** și dispar fără eroare. Le folosești liber, apoi le coci (secțiunea 5).
6. **Scara aplicată** (`bpy.ops.object.transform_apply(scale=True)`) înainte de Bevel și de export.
7. `result` trebuie să fie un dicționar. Pentru semnătura unei funcții cauți cu `search_api_docs`, nu ghicești: API-ul se schimbă între versiuni.

## 4. Randarea

Scripturile sunt în `retete/blender/`. Le copiezi în proiect, în `scripts/blender/`. `BLENDER` înseamnă calea programului: o găsești cu `claude mcp get blender`, la `BLENDER_PATH`.

```bash
# poster transparent, 1600x1000
"BLENDER" -b modele/ceasca.blend --python-exit-code 1 --python scripts/blender/randeaza.py -- public/hero --motor cycles
# rotire completă în 60 de cadre, pentru rețeta 14
"BLENDER" -b modele/ceasca.blend --python-exit-code 1 --python scripts/blender/randeaza.py -- public/ceasca --cadre 60 --latime 1280 --inaltime 800
```

În PowerShell pui `&` în față: `& "C:\...\blender.exe" -b ...`.

- **Eevee** (implicit) pentru cadre multe și probe. **Cycles** pentru posterul final: umbre și reflexii corecte.
- **Trei lumini Area** sunt un început bun: una mare și caldă din față-lateral, una slabă și rece pe partea cealaltă, una din spate pentru contur.
- **Întâi o probă la 480 px**, te uiți la ea, apoi mărimea finală. Pentru rotiri, verifici cadrele 0, un sfert, jumătate și trei sferturi: obiectul nu are voie să iasă din cadru.
- Cadrele încep de la `cadru-000.webp`, deci în rețeta 14: ``adresa={(i) => `/ceasca/cadru-${String(i).padStart(3, "0")}.webp`}``. Pui funcția în afara componentei, ca să nu se recreeze la fiecare randare.
- **Bugetul rămâne sub 2 MB** pentru toată secvența. Dacă îl depășește: mai puține cadre, apoi lățime mai mică, apoi `--calitate 70`.
- Dacă posterul ține locul scenei 3D până se încarcă, îl iei ca **captură din scena web**, nu din Blender. Altfel, la schimb, se vede o săritură de lumină.

## 5. De la .blend la web

```bash
# 1. materiale procedurale sau mai multe materiale → un singur set de texturi (scrie alt fișier)
"BLENDER" -b modele/ceasca.blend --python-exit-code 1 --python scripts/blender/coace.py -- modele/ceasca-web.blend --colectie Web --latura 1024
# 2. verifică și exportă
"BLENDER" -b modele/ceasca-web.blend --python-exit-code 1 --python scripts/blender/export-web.py -- modele/ceasca.glb --colectie Web
# 3. comprimă
npx @gltf-transform/cli optimize modele/ceasca.glb public/modele/ceasca.glb --compress meshopt --texture-compress webp --texture-size 1024 --join-named false --flatten false
# 4. citește ce a ieșit
npx @gltf-transform/cli inspect public/modele/ceasca.glb
```

- **Pasul 1 lipsește** dacă materialele au doar valori simple sau imagini. Coacerea nu păstrează transparența, emisia și shape keys: sticla o refaci în three.js.
- **Pasul 2 se oprește singur** la noduri procedurale, imagini lipsă sau peste 100.000 de triunghiuri (`--triunghiuri` schimbă bugetul). Prea multe: modificator Decimate, mai puține segmente la bevel, fețe care nu se văd șterse.
- **`--join-named false --flatten false`** păstrează obiectele separate, ca să le poți mișca sau colora din React. Fără ele, totul se unește: mai puține apeluri de desenare, dar numele dispar. Pentru un obiect decorativ, le scoți.
- **Luminile și camera nu se exportă.** Le refaci în scenă cu `Lightformer`: mai ieftin decât lumini cu umbre.
- **Culorile:** Blender folosește AgX, React Three Fiber folosește ACES. Rețeta 33 pune `AgXToneMapping`, altfel culorile ies mai contrastante decât le-ai văzut.
- **Meshopt, nu Draco:** decodorul Meshopt e în pachetul drei, cel de Draco se descarcă de pe gstatic.com.

Exemplu măsurat, o ceașcă cu farfurie: 3.200 de triunghiuri, 4 obiecte, 3 texturi de 1024 px. După export 644 KB, după comprimare 150 KB.

În pagină: [33-model-glb.tsx](../retete/33-model-glb.tsx), încărcată prin [01b](../retete/01b-scena-incarcata-corect.tsx).

## 6. Verificare

1. Te uiți la GLB **în pagină**, lângă o captură din Blender: aceeași formă, aceleași culori, nicio față lipsă. O față care lipsește are normala inversă (`Shift+N` în Edit Mode).
2. `inspect` arată dimensiunea, triunghiurile și texturile din bugetul scris în `docs/concept.md`.
3. În tabul Network nu apare niciun domeniu străin.
4. Pe telefon, degetul pe verticală derulează pagina peste model.
5. Fișierul `.blend` e păstrat în afara lui `public/`. Modelele și texturile luate din altă parte au licența notată în `THIRD_PARTY.md`.

Modelele și imaginile făcute în Blender sunt ale tale. Licența GPL privește programul, nu ce creezi cu el: https://www.blender.org/about/license/
