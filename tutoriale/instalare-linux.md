# Instalare pe Linux

Comenzile sunt pentru Ubuntu 20.04+ și Debian 10+. Pe alte distribuții schimbi doar partea cu `apt`. Merge la fel în WSL.

## 1. Git și curl

```bash
sudo apt update
sudo apt install -y git curl
```

**Trebuie să vezi** rândul gol din terminal, fără `E:` la început de rând. Parola pe care o scrii nu se vede; e normal.

## 2. Node.js

Versiunea din `apt` e adesea prea veche. Folosești `nvm`, care nu cere `sudo`. Copiezi comanda de instalare de pe https://github.com/nvm-sh/nvm#installing-and-updating, deschizi un terminal nou, apoi:

```bash
nvm install --lts
```

**Trebuie să vezi** `Now using node v...`.
**Dacă apare `nvm: command not found`:** închide terminalul și deschide-l din nou.

## 3. GitHub CLI

Urmezi pașii pentru distribuția ta de pe https://github.com/cli/cli/blob/trunk/docs/install_linux.md.

## 4. Claude Code

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**Ce face:** descarcă și instalează Claude Code de la producător, în folderul tău. Se actualizează singur.

## 5. Verificare

Într-un terminal nou:

```bash
git --version && node --version && gh --version && claude --version
```

**Trebuie să vezi** câte un număr la fiecare. `node` începe cu `v22` sau mai mult.

| Problemă | Rezolvare |
|---|---|
| `claude: command not found` | `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc`, apoi terminal nou |
| `node` arată o versiune veche | `nvm use --lts`, apoi `nvm alias default 'lts/*'` |
| Playwright spune că lipsesc biblioteci | `npx playwright install --with-deps chromium` |

Totul merge? **Mai departe: [Ghidul, pasul 2](../GHID.md#pasul-2-descarci-stackul)**, unde descarci și instalezi skillurile.

## Unelte opționale

Le instalezi când le cere un audit, nu acum.

| Unealtă | Pentru | Cum |
|---|---|---|
| OSV-Scanner | pachete cu vulnerabilități | https://google.github.io/osv-scanner/installation/ |
| Semgrep | greșeli de securitate în cod | instalezi `uv` (https://docs.astral.sh/uv/), apoi `uv tool install semgrep` |
| Betterleaks | chei uitate în cod | `uv tool install betterleaks-cli` |
| Docker Engine | bază de date locală, scanare ZAP | https://docs.docker.com/engine/install/ |
