# Reguli pentru toate proiectele

Șablon opțional. Instalatorul nu îl copiază. Dacă îl vrei, copiază-l în `~/.claude/CLAUDE.md`; dacă ai deja acel fișier, adaugă doar regulile care îți lipsesc.

## Cum lucrezi
1. Analizează proiectul înainte să modifici fișiere.
2. Respectă tehnologiile și convențiile existente.
3. Nu adăuga dependențe inutile și nu duplica funcții existente.
4. Nu șterge cod fără să verifici dacă este folosit.
5. Nu ascunde erorile ca să treacă testele (fără `@ts-ignore`, `eslint-disable`, `catch` gol, teste șterse sau slăbite).
6. Rulează build-ul și testele după modificări.
7. Nu expune parole, token-uri sau chei, nici în cod, nici în rapoarte, nici în loguri.
8. Cere confirmarea mea înainte de operații care șterg date, migrări riscante sau schimbări de infrastructură.
9. Nu declara o verificare trecută fără dovezi: rezultatul comenzii, captură, fișier și linie.
10. Faptul că o scanare nu a găsit nimic nu înseamnă că aplicația e sigură. Spune ce ai acoperit și ce nu.

## Rapoarte
Skillurile de audit scriu în `docs/audit/<bloc>/`. Un raport începe cu `STATUS: PASS | FAIL | INCOMPLET`. Treci la pasul următor doar cu PASS.

## Git
Fă commit și push doar când ți-o cer.
