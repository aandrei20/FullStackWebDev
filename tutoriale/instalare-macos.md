# Instalare pe macOS

Merge pe macOS 13 sau mai nou, cu procesor Apple sau Intel. Durează 15-20 de minute.

## 1. Deschide Terminalul

Cmd + Spațiu → scrii `terminal` → Enter.

## 2. Git

```bash
xcode-select --install
```

**Ce face:** instalează uneltele Apple pentru programatori, între care și Git.
**Trebuie să vezi** o fereastră în care apeși **Install**. Durează câteva minute.
**Dacă scrie că sunt deja instalate:** treci mai departe.

## 3. Homebrew

Programul cu care instalezi restul. Dacă `brew --version` arată un număr, îl ai deja. Altfel, copiezi comanda de pe pagina oficială, https://brew.sh.

**La final citește ultimele rânduri:** pe procesoarele Apple îți cere să rulezi două comenzi (`Next steps`). Fără ele, `brew` nu e găsit.

## 4. Node.js și GitHub CLI

```bash
brew install node gh
```

**Trebuie să vezi** la final căi care conțin `Cellar/node` și `Cellar/gh`.

## 5. Claude Code

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**Ce face:** descarcă și instalează Claude Code de la producător. Se actualizează singur.
**Dacă preferi Homebrew:** `brew install --cask claude-code`. În varianta asta îl actualizezi tu, cu `brew upgrade claude-code`.

## 6. Verificare

Închide Terminalul (Cmd + Q), deschide-l din nou, apoi:

```bash
git --version && node --version && gh --version && claude --version
```

**Trebuie să vezi** câte un număr la fiecare. `node` începe cu `v22` sau mai mult.

| Problemă | Rezolvare |
|---|---|
| `command not found: brew` | rulează cele două comenzi din `Next steps`, afișate la instalarea Homebrew |
| `command not found: claude` | adaugă folderul: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc`, apoi terminal nou |
| `node` arată o versiune veche | `which node` îți spune de unde vine; probabil ai altă instalare, pe care o scoți |
| `EACCES` la `npm install -g` | nu folosi `sudo`; instalează Node.js prin Homebrew |

Totul merge? **Mai departe: [Ghidul, pasul 2](../GHID.md#pasul-2-descarci-stackul)**, unde descarci și instalezi skillurile.

## Unelte opționale

Le instalezi când le cere un audit, nu acum.

| Unealtă | Pentru | Comanda |
|---|---|---|
| OSV-Scanner | pachete cu vulnerabilități | `brew install osv-scanner` |
| Semgrep | greșeli de securitate în cod | `brew install uv`, apoi `uv tool install semgrep` |
| Betterleaks | chei uitate în cod | `uv tool install betterleaks-cli` |
| Docker Desktop | bază de date locală, scanare ZAP | https://docs.docker.com/desktop/setup/install/mac-install/ |
