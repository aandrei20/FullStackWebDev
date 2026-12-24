# Instalare pe Windows 10 și 11

Durează 15-20 de minute. Nu ai nevoie de drepturi de administrator pentru Claude Code; Git și Node.js pot cere o confirmare.

## 1. Deschide PowerShell

Tasta Windows → scrii `powershell` → Enter. Apare o fereastră cu un rând de forma `PS C:\...>`.

Verifici că ai `winget`, programul cu care instalezi restul:

```powershell
winget --version
```

**Trebuie să vezi** un număr, de exemplu `v1.12`.
**Dacă nu este recunoscut:** deschide Microsoft Store, caută **App Installer**, instalează-l, apoi redeschide PowerShell.

## 2. Dă voie scripturilor tale

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

**Ce face:** Windows blochează implicit toate scripturile PowerShell, inclusiv `npm`. Setarea le permite pe cele de pe calculatorul tău și pe cele semnate, doar pentru utilizatorul tău.
**Dacă te întreabă ceva:** scrii `Y` (sau `D`, pe Windows în română), apoi Enter. Dacă nu apare nimic, e bine.
**Dacă scrie că setarea e impusă de o politică:** calculatorul e administrat de firmă sau școală. Scrii `npm.cmd` și `npx.cmd` în loc de `npm` și `npx`.

## 3. Git

```powershell
winget install -e --id Git.Git
```

**Ce face:** instalează Git și Git Bash, pe care le folosește și Claude Code.
**Trebuie să vezi** `Successfully installed`. Prima dată poate întreba dacă accepți condițiile: scrii `Y`.

## 4. Node.js

```powershell
winget install -e --id OpenJS.NodeJS.LTS
```

**Ce face:** instalează versiunea stabilă, cu suport lung.
**Trebuie să vezi** `Successfully installed`.

## 5. GitHub CLI

```powershell
winget install -e --id GitHub.cli
```

## 6. Claude Code

```powershell
irm https://claude.ai/install.ps1 | iex
```

**Ce face:** descarcă și instalează Claude Code de la producător. Se actualizează singur.
**Dacă preferi winget:** `winget install Anthropic.ClaudeCode`. În varianta asta îl actualizezi tu, cu `winget upgrade Anthropic.ClaudeCode`.

## 7. Verificare

**Închide PowerShell și deschide-l din nou**, apoi:

```powershell
git --version
node --version
npm --version
gh --version
claude --version
```

**Trebuie să vezi** câte un număr la fiecare. `node` începe cu `v22` sau mai mult.

| Problemă | Rezolvare |
|---|---|
| `claude` nu este recunoscut | vezi mai jos, „Windows nu găsește Claude Code” |
| `git`, `node` sau `gh` nu este recunoscut după redeschidere | repornește calculatorul; dacă rămâne, reia instalarea acelui program |
| `npm.ps1 cannot be loaded` sau „rularea scripturilor este dezactivată” | reia pasul 2 |
| `claude` merge, dar ceva pare greșit | `claude doctor` îți spune ce |
| `irm` spune că nu se poate conecta | verifică internetul sau rețeaua firmei; încearcă varianta cu winget |

**Windows nu găsește Claude Code.** Programul se instalează în `.local\bin` din folderul tău, dar instalatorul nu adaugă singur acel folder la lista în care Windows caută programe (PATH). Îl adaugi tu, o singură dată:

```powershell
$cale = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', "$cale;$env:USERPROFILE\.local\bin", 'User')
```

Închizi PowerShell, îl deschizi din nou și scrii `claude --version`.

Totul merge? **Mai departe: [Ghidul, pasul 2](../GHID.md#pasul-2-descarci-stackul)**, unde descarci și instalezi skillurile.

## Unelte opționale

Le instalezi când le cere un audit, nu acum.

| Unealtă | Pentru | Comanda |
|---|---|---|
| OSV-Scanner | pachete cu vulnerabilități | `winget install -e --id Google.OSVScanner` |
| Semgrep | greșeli de securitate în cod | `winget install -e --id astral-sh.uv`, terminal nou, apoi `uv tool install semgrep` |
| Betterleaks | chei uitate în cod | `uv tool install betterleaks-cli` |
| Docker Desktop | bază de date locală, scanare ZAP | https://docs.docker.com/desktop/setup/install/windows-install/ |
