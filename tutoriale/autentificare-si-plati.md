# Autentificare și plăți

Aici greșelile costă. Lucrezi în **mod de test** până la final și nu sari auditul.

## Partea 1: conturi

### Email și parolă

```
/supabase conturi cu email și parolă, confirmare pe email și resetare
```

Pe Firebase:

```
/firebase conturi cu email și parolă, confirmare pe email, resetare și sesiune pe server
```

Parolele le ține Supabase sau Firebase, nu tu.

**Verifici:** cont nou, email de confirmare, parolă greșită, resetare, ieșire din cont. Apoi intri direct pe o pagină privată fără să fii conectat: trebuie să te trimită la login.

### Conectare cu Google, pe Supabase

1. https://console.cloud.google.com → proiect nou → **APIs & Services** → **OAuth consent screen**: numele aplicației și emailul tău.
2. **Credentials** → **Create credentials** → **OAuth client ID** → **Web application**.
3. La **Authorized redirect URIs** pui adresa pe care ți-o arată Supabase la Authentication → Sign In / Providers → Google.
4. Copiezi **Client ID** și **Client Secret** în Supabase, nu în conversație.
5. Ceri: `/supabase adaugă butonul de conectare cu Google`.

**Dacă apare `redirect_uri_mismatch`:** adresa de la pasul 3 diferă, chiar și printr-un singur caracter.

### Conectare cu Google, pe Firebase

1. https://console.firebase.google.com → proiectul tău → **Authentication** → **Sign-in method** → **Google** → pornești și alegi emailul de contact.
2. **Settings** → **Authorized domains**: adaugi domeniul site-ului, fără `https://` și fără port.
3. Ceri: `/firebase adaugă butonul de conectare cu Google`.

**Dacă fereastra se închide imediat, cu `auth/unauthorized-domain`:** lipsește domeniul de la pasul 2.

### Emailuri

`/resend` trimite, `/react-email` desenează mesajul, `/email-best-practices` te ține departe de spam.

1. Cont pe https://resend.com.
2. **Domains** → adaugi domeniul → copiezi înregistrările DNS la furnizorul domeniului.
3. Creezi o cheie doar cu drept de trimitere și o pui în `.env.local`.

**Verifici:** trimiți spre Gmail, apoi „Afișați originalul”: SPF, DKIM și DMARC trebuie să arate PASS.

### Protecție

`/upstash-ratelimit-js` limitează încercările de login, iar `/turnstile-spin` oprește roboții la formulare. Vezi [Securitate](securitate.md).

---

## Partea 2: plăți

### Alegerea

`/plati-romania` compară Stripe cu Netopia pentru cazul tău și calculează comisionul. Partea fiscală (TVA, facturi, e-Factura) o confirmă un contabil.

### Stripe, în mod de test

1. Cont pe https://dashboard.stripe.com. Lucrezi în **Sandbox** sau **Test mode**.
2. Cheile de test încep cu `pk_test_` și `sk_test_`. Le pui în `.env.local`.
3. Ceri:

```
/stripe-best-practices plată unică pentru coș, cu pagina Stripe Checkout, în lei
```

Datele cardului se scriu pe pagina Stripe, nu pe a ta.

### Webhook: cum află site-ul că s-a plătit

Pagina de „mulțumim” **nu e o dovadă de plată**: omul poate închide browserul înainte sau o poate deschide direct. Stripe trimite un mesaj separat, numit webhook. `/backend-nextjs` știe cum se verifică semnătura și cum tratezi un mesaj primit de două ori.

Pe calculatorul tău, cu Stripe CLI (https://docs.stripe.com/stripe-cli/install):

```
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

**Trebuie să vezi** o valoare care începe cu `whsec_`. O pui în `.env.local` și repornești site-ul. Adresa din comandă trebuie să fie cea din proiectul tău.

### Carduri de probă

| Card | Rezultat |
|---|---|
| `4242 4242 4242 4242` | reușește |
| `4000 0025 0000 3155` | cere confirmarea băncii |
| `4000 0000 0000 9995` | fonduri insuficiente |

Orice dată viitoare și orice trei cifre.

**Verifici:** plată reușită, plată refuzată, browser închis imediat după plată, rambursare din panoul Stripe. De fiecare dată comanda din baza ta are starea corectă.

### Abonamente

```
/stripe-best-practices abonament lunar, cu portalul în care clientul își schimbă cardul sau renunță
```

Renunțarea trebuie să fie la fel de ușoară ca abonarea.

### Magazin

`/magazin-online` se ocupă de coș, stoc (două persoane, o singură bucată), livrare, retur în 14 zile și datele obligatorii de pe pagina produsului.

### Trecerea pe bani adevărați

- [ ] `/security-audit` și `/backend-audit` au PASS;
- [ ] contul Stripe e verificat, cu datele firmei;
- [ ] cheile `live` sunt puse doar la hosting, în Production;
- [ ] webhook-ul e creat și pentru adresa publică, cu secretul lui;
- [ ] ai făcut o plată reală mică și ai rambursat-o;
- [ ] termenii, returul și datele firmei sunt pe site ([Legal](legal.md)).

## Dacă ceva nu merge

| Ce vezi | Cauza obișnuită |
|---|---|
| plata reușește, comanda rămâne „în așteptare” | webhook-ul nu ajunge sau secretul e greșit; vezi Stripe → Developers → Webhooks |
| „No signatures found” | ai folosit secretul din alt mediu |
| suma e de 100 de ori mai mare sau mai mică | Stripe lucrează în bani: 12,50 lei = `1250` |
| emailul nu ajunge | domeniul nu e verificat în Resend |

Mai departe: [Testare](testare.md).
