# Instalează stackul pe Windows. Nu șterge și nu suprascrie skillurile pe care le ai deja.
# Rulare:  powershell -ExecutionPolicy Bypass -File .\install.ps1
# Opțiunile merg mai departe la instalator, de exemplu:  .\install.ps1 --categorii 2,3
$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

function Test-Program($nume, $id) {
  if (Get-Command $nume -ErrorAction SilentlyContinue) { return $true }
  Write-Host "Lipsește $nume. Instalează-l cu:  winget install -e --id $id"
  Write-Host "Apoi închide terminalul, deschide-l din nou și reia comanda."
  return $false
}

$areGit = Test-Program "git" "Git.Git"
$areNode = Test-Program "node" "OpenJS.NodeJS.LTS"
if (-not ($areGit -and $areNode)) { exit 1 }

$versiune = [int]((node --version).TrimStart("v").Split(".")[0])
if ($versiune -lt 22) {
  Write-Host "Ai Node.js $versiune, iar stackul cere cel puțin 22. Rulează:  winget install -e --id OpenJS.NodeJS.LTS"
  exit 1
}
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
  Write-Host "Atenție: nu găsesc Claude Code. Skillurile se instalează, dar le poți folosi abia după ce îl instalezi (vezi GHID.md)."
}

# PowerShell transformă 2,3 într-o listă; o punem la loc ca text
$optiuni = @($args | ForEach-Object { if ($_ -is [array]) { $_ -join "," } else { "$_" } })

node (Join-Path $PSScriptRoot "scripts\stack.mjs") instaleaza @optiuni
exit $LASTEXITCODE
