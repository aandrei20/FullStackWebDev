# Testare

Un test e o verificare pe care calculatorul o repetă de fiecare dată. Îl scrii o dată și afli imediat când o modificare strică altceva.

Cu `/site`, testele, vânătoarea de bug-uri și auditul de calitate pornesc singure în blocul 5. Comenzile de mai jos îți trebuie când lucrezi fără el.

## Ce fel de teste

| Fel | Întrebarea | Skill |
|---|---|---|
| unitar | funcția calculează corect? | `/vitest` |
| de integrare | codul și baza de date lucrează împreună? | `/write-tests` |
| cap-coadă (end-to-end) | un om poate comanda, de la început la sfârșit? | `/playwright-best-practices` |
| vizual | arată la fel ca ieri? | `/playwright-best-practices` |
| de încărcare | rezistă la 200 de oameni deodată? | `/k6` |

Nu urmări un procent. Testezi întâi ce te costă dacă se strică: bani, conturi, date.

## 1. Teste pentru codul tău

```
/write-tests
```

**Ce face:** citește proiectul, scrie teste pentru zonele importante și le rulează.
**Trebuie să vezi** `docs/audit/testing/` cu un raport. Rulezi și tu:

```
npm test
```

**Un test bun pică atunci când strici codul.** Verifică: „strică intenționat calculul totalului, arată-mi că testul pică, apoi repară”.

## 2. Teste ca un vizitator

```
/e2e-testing
```

Prima dată descarcă browserele de test (câteva sute de MB). Vezi testele rulând:

```
npx playwright test --ui
```

Cu `/playwright-cli`, Claude deschide singur site-ul, apasă și se uită la rezultat: „deschide pagina de contact, trimite formularul gol și arată-mi ce apare”.

## 3. Comparație vizuală

```
/playwright-best-practices test vizual pentru prima pagină, la 390 și 1440 px
```

Prima rulare salvează imaginea de referință. La următoarele, o diferență dă eroare și îți arată unde. Animațiile și datele care se schimbă se opresc în test, altfel pică degeaba. Dacă schimbarea e voită: `npx playwright test --update-snapshots`.

## 4. Vânătoarea de bug-uri

```
/bug-hunt
```

Încearcă ce nu ți-a trecut prin minte: date goale, dublu-click, butonul înapoi, rețea lentă, diacritice.

## 5. Când ai un bug

```
/diagnosing-bugs uneori totalul din coș e greșit după ce schimb cantitatea repede
```

Dai: ce ai făcut, ce te așteptai, ce s-a întâmplat, mesajul întreg. Skill-ul reproduce bug-ul **înainte** să repare. Dacă îți propune o reparație fără să-l fi reprodus, cere-i dovada.

## 6. Încărcare

Doar pe site-ul tău, rulat local sau pe un mediu de probă. Instalezi k6 (https://grafana.com/docs/k6/latest/set-up/install-k6/), apoi:

```
/k6 test cu 50 de vizitatori pe pagina de produse, pe localhost
```

**Citești** două valori: `http_req_failed` (sub 1%) și `p(95)` la `http_req_duration` (cât așteaptă aproape toți).

## 7. Calitatea codului

```
/audit-calitate
```

Este un code review pe tot proiectul: complexitate, cod duplicat, cod mort, tipuri slabe. La FAIL scrii `/refactor`, care schimbă structura fără să schimbe comportamentul, apoi reiei auditul. Pentru ultimele modificări există comanda încorporată `/code-review`.

## Tot blocul, automat

```
/run-block testare
```

Blocurile se cheamă pe nume: `start`, `frontend`, `backend`, `testare`, `calitate`, `securitate`, `lansare`. Rulează audituri și reparații, cel mult trei cicluri. Costă mai mult decât manual, pentru că fiecare comandă e o sesiune nouă.

## Dacă ceva nu merge

| Ce vezi | Cauza obișnuită |
|---|---|
| test care uneori trece, uneori nu | așteaptă un timp fix în loc de un eveniment; ceri `/playwright-best-practices` să îl facă stabil |
| „Executable doesn't exist” | `npx playwright install` |
| toate testele pică deodată | site-ul nu pornește; rulezi `npm run dev` și citești eroarea |
| Claude vrea să șteargă un test care pică | refuzi și întrebi dacă greșește testul sau aplicația |

Mai departe: [Securitate](securitate.md).
