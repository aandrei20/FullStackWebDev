# SEO și lansare

## 1. Texte

```
/product-marketing
/copywriting pagina principală
```

Primul adună cine e clientul și ce îi oferi. Al doilea scrie textele pornind de acolo. **Citești tu tot** și ștergi orice nu e adevărat: numere, premii, recenzii.

Test: un prieten se uită cinci secunde la prima pagină. Știe ce oferi și ce trebuie să facă?

## 2. Viteză

```
/performance-audit
```

Măsoară site-ul construit pentru producție. Ce urmărești:

| Măsură | Ce înseamnă | Bine |
|---|---|---|
| LCP | când apare elementul principal | până la 2,5 s |
| INP | cât de repede răspunde la atingere | până la 200 ms |
| CLS | cât sare pagina | până la 0,1 |

Reparații: `/core-web-vitals`. De cele mai multe ori vinovate sunt imaginile mari și JavaScriptul inutil.

Verifici și site-ul public pe https://pagespeed.web.dev.

## 3. Google

```
/seo-audit
/seo repară ce a găsit auditul
/schema firmă locală: adresă, program, telefon
```

Apoi îi spui lui Google că exiști:

1. https://search.google.com/search-console → **Add property** → **Domain**.
2. Copiezi înregistrarea `TXT` la DNS, apoi **Verify**.
3. **Sitemaps** → scrii `sitemap.xml` → **Submit**.

**Trebuie să vezi** „Success”. Apariția în rezultate durează de la câteva zile la câteva săptămâni. Nimeni nu poate garanta primul loc.

**Capcană mare:** `noindex` rămas de la mediul de probă. Auditul îl caută, dar verifică și tu: caută `site:domeniul-tau.ro` pe Google după două săptămâni.

Firmă locală? Profilul de pe https://business.google.com aduce adesea mai mulți clienți decât site-ul.

## 4. Câți oameni intră

```
/analytics-fara-cookies trimiterea formularului și apelurile telefonice
```

Umami nu pune cookie-uri. Alegi două sau trei evenimente care înseamnă ceva, nu douăzeci. Textul din politica de confidențialitate se actualizează: [Legal](legal.md).

## 5. Lansarea

```
/production-audit
```

Reverifică totul. **Trebuie să vezi** `VERDICT: GATA DE PRODUCȚIE`. Apoi:

```
/launch cafenea de cartier, buget zero, trei canale
```

Primești un plan de marketing cu zile și mesaje. Lansezi marți sau miercuri dimineața, nu vineri: vrei să fii la birou dacă se strică ceva.

**În ziua lansării:** trimiți tu un formular, faci o comandă, te uiți la erori din oră în oră.

## 6. Teste A/B

`/ab-testing` compară două variante. Cu puțini vizitatori, rezultatul e noroc: skill-ul calculează câți îți trebuie. Sub câteva mii pe lună, vorbești mai bine cu cinci clienți.

## Dacă ceva nu merge

| Ce vezi | Ce faci |
|---|---|
| „Discovered, currently not indexed” | aștepți; adaugi legături spre pagină din restul site-ului |
| imaginea greșită la distribuirea pe Facebook | https://developers.facebook.com/tools/debug → **Scrape Again** |
| scor Lighthouse diferit la fiecare rulare | normal; rulezi de cinci ori și iei valoarea din mijloc |
| zero vizite în Umami | blocantul de reclame te exclude pe tine; încerci de pe telefon |

Mai departe: [Legal](legal.md) și [Mentenanță](mentenanta.md).
