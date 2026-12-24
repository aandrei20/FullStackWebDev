---
name: toolkit
description: "Arată unde sunt în flux: ce rapoarte există, ce STATUS au și ce comandă rulez mai departe. Doar citește."
disable-model-invocation: true
argument-hint: "[bloc]"
---

# /toolkit: unde sunt?

Starea rapoartelor:

!`grep -rH -m1 "^STATUS:" docs/audit 2>/dev/null || echo "Niciun raport încă. Începe cu /project-analysis (proiect existent) sau /site (proiect nou)."`

## Ce ai de făcut

Din liniile de mai sus și din tabel, spune-mi în câteva rânduri:

1. în ce bloc sunt;
2. ce comandă rulez mai departe;
3. dacă blocul curent e gata (toate rapoartele au `STATUS: PASS`) și pot trece la următorul.

Dacă `$ARGUMENTS` e un bloc, arată doar acel bloc. Nu modifica fișiere și nu rula alt skill.

## Blocurile

| Bloc | Comenzi, în ordine | Rapoarte | Gata când |
|---|---|---|---|
| start | `/project-analysis` | `docs/audit/start/` | raportul există și l-am citit |
| frontend | `/frontend-audit`, `/ui-ux-audit`, `/responsive-audit`, `/feature-completeness-audit`, `/frontend-fix` | `docs/audit/frontend/` | cele 4 audituri au PASS |
| backend | `/backend-design` (aprob), `/backend-build`, `/backend-audit` | `docs/backend/`, `docs/audit/backend/` | design aprobat, backend-audit PASS |
| testare | `/write-tests`, `/e2e-testing`, `/bug-hunt` | `docs/audit/testing/` | toate 3 PASS |
| calitate | `/audit-calitate`, `/refactor` | `docs/audit/quality/` | audit-calitate PASS |
| securitate | `/security-audit`, `/pentest` (doar manual), `/security-fix` | `docs/audit/security/` | ambele PASS |
| lansare | `/performance-audit`, `/seo-audit`, `/documentation`, `/production-audit` | `docs/audit/release/` | production-audit PASS |

## Trei moduri de lucru

- **Site nou, ghidat:** `/site` trece prin planificare, design, construcție, audit și lansare. Pornește singur `backend-design`, `backend-build`, `write-tests`, `e2e-testing`, `bug-hunt` și `documentation`; se oprește la aprobarea designului de backend și după fiecare bloc. Fără opriri doar dacă ceri explicit „mod nesupravegheat”; plățile, ștergerile, publicarea și testele de atac cer și atunci confirmarea ta.
- **Manual:** rulezi tu fiecare comandă din tabel, preferabil auditul într-o sesiune nouă.
- **Automat, pe bloc:** `/run-block <bloc>` face audit, reparare și audit din nou, cel mult 3 cicluri. Se oprește la aprobarea arhitecturii și nu rulează `/pentest`.

## Reguli

- Treci la blocul următor doar cu PASS. La FAIL: repararea blocului, apoi auditul din nou.
- La INCOMPLET: rezolvi ce a lipsit, de obicei o unealtă, și reiei auditul.
- Cel mult 3 cicluri. Dacă rămân probleme High, cauza e de design: oprește-te și discutăm.
- Dacă s-a schimbat cod după raport (`git diff --name-only <Commit> -- . ":(exclude)docs" ":(exclude)*.md"`, plus fișierele noi din `git status --short`; fără Git, altă amprentă la `node ~/.claude/skills/production-audit/scripts/amprenta.mjs`), recomandă reluarea. Commiturile cu documentație nu contează.
