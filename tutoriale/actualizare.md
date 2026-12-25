# Actualizarea stackului

Sunt trei lucruri diferite de actualizat, plus [Blender](#blender), dacă îl folosești. Nu le face pe toate în aceeași zi.

## 1. Claude Code

Instalat cu comanda oficială, se actualizează singur. Forțezi cu:

```
claude update
```

Instalat cu winget: `winget upgrade Anthropic.ClaudeCode`. Cu Homebrew: `brew upgrade claude-code`.

## 2. Skillurile, la versiunea publicată aici

În folderul `FullStackWebDev`:

```
git pull --ff-only
```

**Trebuie să vezi** „Already up to date” sau lista fișierelor noi.
**Dacă apare „Not possible to fast-forward” sau „local changes”:** ai modificat ceva în folder. Întrebi Claude: „ce am schimbat local și cum păstrez?”

Apoi rulezi instalatorul din nou.

Windows:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

macOS și Linux:

```bash
sh install.sh
```

**Ce face:** actualizează doar skillurile schimbate.

| Mesaj | Înseamnă |
|---|---|
| `Nimic de făcut.` | ești la zi |
| `Neatinse, le-ai modificat tu: …` | păstrează versiunea ta. Vrei versiunea nouă? Muți folderul skill-ului în altă parte și rulezi din nou |
| `Neatinse, exista deja un skill cu același nume: …` | ai un skill al tău cu numele ăsta; decizi tu care rămâne |
| `Nu mai fac parte din stack: …` | îți dă comanda cu care le scoți |

Dacă folosești și skillurile opționale, adaugi `--cu-optionale`.

La final:

```
node scripts/stack.mjs verifica
```

Închizi și redeschizi Claude Code.

## 3. Stackul însuși

Pentru cine vrea să caute skilluri mai bune. Întâi îți faci o copie a repo-ului pe contul tău (**Fork**, pe GitHub), pe care o clonezi și din care instalezi. Apoi, în Claude Code, pornit în acel folder:

```
/actualizeaza-stack
```

**Ce face:**

1. compară fiecare skill extern cu versiunea nouă a autorului;
2. caută skilluri mai bune și unele abandonate;
3. îți arată un tabel: adaugă, înlocuiește, actualizează, scoate, cu motiv și dovadă;
4. **se oprește și așteaptă**. Poți accepta doar o parte;
5. aplică, testează, actualizează README, tutorialele și licențele, apoi îți arată modificările.

Vezi doar ce s-a schimbat la autori, fără să modifici nimic:

```
node scripts/stack.mjs actualizari
```

**De ce nu e automat:** un skill e un set de instrucțiuni pe care Claude le urmează. O versiune nouă, necitită, poate face altceva decât te aștepți. De aceea fiecare e fixată la un commit și se schimbă doar după ce cineva o citește.

Cât de des: la două sau trei luni.

## Blender

Add-on-ul și serverul se actualizează **împreună**, la aceeași versiune:

1. În Blender: Edit → Preferences → Get Extensions → **Install Available Updates**.
2. Întrebi Claude: „ce versiune de add-on MCP am în Blender și care e commitul aceleiași versiuni la https://projects.blender.org/lab/blender_mcp?”
3. Rulezi din nou comanda `uv tool install` din [tutorialul 3D](3d.md#instalare-o-singură-dată), cu `--force` și commitul nou.

Dacă actualizezi Blender și se schimbă folderul lui, reiei și legătura cu Claude Code: calea e scrisă în ea.
