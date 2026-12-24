#!/bin/sh
# Instalează stackul pe macOS și Linux. Nu șterge și nu suprascrie skillurile pe care le ai deja.
# Rulare:  sh install.sh
# Opțiunile merg mai departe la instalator, de exemplu:  sh install.sh --categorii 2,3
set -eu

lipsa=0
for program in git node; do
  if ! command -v "$program" >/dev/null 2>&1; then
    echo "Lipsește $program. Vezi tutoriale/instalare-macos.md sau tutoriale/instalare-linux.md."
    lipsa=1
  fi
done
[ "$lipsa" -eq 0 ] || exit 1

versiune=$(node --version | sed 's/^v//' | cut -d. -f1)
if [ "$versiune" -lt 22 ]; then
  echo "Ai Node.js $versiune, iar stackul cere cel puțin 22. Vezi tutorialul de instalare."
  exit 1
fi
command -v claude >/dev/null 2>&1 || echo "Atenție: nu găsesc Claude Code. Skillurile se instalează, dar le poți folosi abia după ce îl instalezi (vezi GHID.md)."

folder=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec node "$folder/scripts/stack.mjs" instaleaza "$@"
