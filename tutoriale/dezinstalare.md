# Dezinstalare

## Toate skillurile din stack

În folderul `FullStackWebDev`, întâi vezi ce s-ar scoate:

```
node scripts/stack.mjs dezinstaleaza --simulare
```

Apoi:

```
node scripts/stack.mjs dezinstaleaza
```

**Ce face:** șterge doar folderele puse de instalator și nemodificate.
**Ce nu atinge:** skillurile tale, cele modificate de tine, setările, pluginurile, proiectele.
**Trebuie să vezi** `Scoase: 103.` Dacă apare și `Păstrate, pentru că le-ai modificat`, le ștergi manual, dacă nu îți mai trebuie: sunt în `~/.claude/skills/<nume>` (pe Windows, `C:\Users\<nume>\.claude\skills`).

## Doar o parte

```
node scripts/stack.mjs dezinstaleaza --doar phaser,videojs
node scripts/stack.mjs dezinstaleaza --categorii 15
```

Numerele categoriilor le vezi cu `node scripts/stack.mjs lista`.

## Folderul descărcat

După dezinstalare poți șterge folderul `FullStackWebDev`, ca pe orice folder. Dacă îl ștergi **înainte**, clonezi repo-ul din nou și rulezi comanda de mai sus: lista celor instalate se păstrează în `~/.claude/webstack-manifest.json`.

## Legătura cu Blender

```
claude mcp remove blender -s user
uv tool uninstall blender-mcp
```

În Blender: Edit → Preferences → Get Extensions → `MCP` → săgeata din dreapta → **Uninstall**. Fișierele `.blend` rămân. Dacă nu folosești alte extensii de pe internet, poți debifa și System → Network → **Allow Online Access**.

## Programele

Le scoți doar dacă nu le folosești la altceva.

| | Windows | macOS |
|---|---|---|
| Claude Code (instalat cu comanda oficială) | https://code.claude.com/docs/en/setup#uninstall-claude-code | la fel |
| Claude Code (winget, Homebrew) | `winget uninstall Anthropic.ClaudeCode` | `brew uninstall --cask claude-code` |
| GitHub CLI | `winget uninstall GitHub.cli` | `brew uninstall gh` |
| Node.js | `winget uninstall OpenJS.NodeJS.LTS` | `brew uninstall node` |
| Git | `winget uninstall Git.Git` | rămâne, vine cu uneltele Apple |
| Blender | `winget uninstall BlenderFoundation.Blender` | muți Blender din Applications la gunoi |
| uv | `winget uninstall astral-sh.uv` | `brew uninstall uv` |

Site-urile făcute continuă să meargă: nu depind de skilluri.
