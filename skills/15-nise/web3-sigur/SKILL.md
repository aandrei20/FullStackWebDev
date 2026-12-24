---
name: web3-sigur
description: "Web3: conectare portofel, semnături, tranzacții pe rețea de test, riscuri. Fără chei private în cod."
---

# Web3, fără accidente

Tranzacțiile nu se pot anula. De aceea regulile vin înaintea codului.

## Reguli care nu se negociază

1. **Nicio cheie privată sau frază de recuperare** în chat, cod, `.env` urcat în Git sau CI. Una ajunsă acolo e compromisă: muți fondurile și o abandonezi.
2. **Rețeaua implicită e cea de test** (Sepolia sau locală). Rețeaua reală, doar la cererea explicită a utilizatorului.
3. **Înainte de orice tranzacție** arăți: rețeaua, adresa completă, suma, costul estimat, ce face contractul. Apoi te oprești până confirmă omul. Semnează el, în portofelul lui.
4. **Adresele de contracte** se iau din documentația oficială a proiectului și se verifică pe explorer. Niciodată din memorie.
5. **Un contract care ține bani** are nevoie de audit extern. Acest skill nu îl înlocuiește.

## Conectarea portofelului

```bash
npm install wagmi viem @tanstack/react-query
```

`web3/config.ts`

```ts
import { createConfig, http, injected } from "wagmi";
import { sepolia } from "wagmi/chains";

export const config = createConfig({
  chains: [sepolia], // rețeaua reală se adaugă doar la cerere explicită
  connectors: [injected()],
  transports: { [sepolia.id]: http(process.env.NEXT_PUBLIC_RPC_SEPOLIA) },
  ssr: true,
});
```

`web3/trimite.tsx`

```tsx
"use client";
import { useState } from "react";
import { formatEther, isAddress, parseEther } from "viem";
import { useAccount, useConnect, useEstimateFeesPerGas, useSendTransaction, useWaitForTransactionReceipt } from "wagmi";
import { sepolia } from "wagmi/chains";

export function Trimite() {
  const cont = useAccount(), conectare = useConnect();
  const [catre, setCatre] = useState(""), [suma, setSuma] = useState("0.001"), [verificat, setVerificat] = useState(false);
  const taxe = useEstimateFeesPerGas({ chainId: sepolia.id });
  const tx = useSendTransaction();
  const chitanta = useWaitForTransactionReceipt({ hash: tx.data });
  if (!cont.isConnected) return <>{conectare.connectors.map((c) => <button key={c.uid} type="button" onClick={() => conectare.connect({ connector: c })} className="min-h-11">Conectează {c.name}</button>)}</>;
  const corecte = isAddress(catre) && /^\d+(\.\d{1,18})?$/.test(suma);
  return (
    <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); if (corecte && verificat) tx.sendTransaction({ to: catre, value: parseEther(suma), chainId: sepolia.id }); }}>
      <label>Către <input value={catre} onChange={(e) => { setCatre(e.target.value.trim()); setVerificat(false); }} className="w-full font-mono text-base" /></label>
      <label>Sumă (ETH de test) <input value={suma} inputMode="decimal" onChange={(e) => { setSuma(e.target.value); setVerificat(false); }} className="text-base" /></label>
      {corecte && <p>Rețea: {sepolia.name}. Trimiți {suma} ETH către <code className="break-all">{catre}</code>. Cost maxim estimat: {taxe.data ? formatEther(taxe.data.maxFeePerGas * BigInt(21000)) : "…"} ETH.</p>}
      <label><input type="checkbox" checked={verificat} onChange={(e) => setVerificat(e.target.checked)} /> Am verificat adresa și suma</label>
      <button type="submit" disabled={!corecte || !verificat || tx.isPending}>Trimite</button>
      <p role="status">{tx.error ? "Tranzacția nu a fost trimisă." : chitanta.data ? (chitanta.data.status === "success" ? "Confirmată." : "Respinsă de rețea.") : tx.data ? "Se așteaptă confirmarea…" : ""}</p>
    </form>
  );
}
```

## Autentificare cu portofelul

„Am primit adresa din browser” nu dovedește nimic. Serverul dă un număr unic, omul semnează un mesaj Sign-In with Ethereum, iar serverul verifică semnătura, **domeniul**, rețeaua, expirarea și că numărul nu a mai fost folosit: https://viem.sh/docs/siwe/actions/verifySiweMessage

## Capcane

- **Aprobare nelimitată de tokeni:** un contract compromis golește portofelul. Ceri exact suma necesară.
- **Zecimale diferite:** ETH are 18, USDC are 6. Citești `decimals()`, nu presupui.
- **Sume ca `number`:** pierd precizie. Folosești `bigint`.
- **Preț dintr-un singur DEX:** poate fi manipulat într-o singură tranzacție. Folosești un oracol.
- **„Trimisă” nu înseamnă „confirmată”.** Aștepți chitanța și verifici `status`.
- **Adresă schimbată de un program de pe calculator** la copiere: arăți adresa întreagă și ceri verificarea.

## Contracte

Foundry (https://getfoundry.sh) pentru teste și OpenZeppelin (https://docs.openzeppelin.com/contracts) pentru piese verificate. Ordinea: verificări, schimbarea stării, abia apoi apelul extern. Teste cu valori aleatoare (`forge test` cu fuzzing) și `slither` înainte de rețeaua de test.

## Legal

Criptoactivele au reguli proprii în UE (Regulamentul MiCA) și obligații fiscale. Ceri un jurist înainte de lansare.

## Verificare

Pe Sepolia, cu ETH de test: conectare, refuz în portofel, rețea greșită, sold insuficient, tranzacție confirmată și una respinsă. `secrets-audit` nu găsește nicio cheie în istoric.

Documentație: https://wagmi.sh · https://viem.sh · https://ethereum.org/developers/docs/ · https://eur-lex.europa.eu/eli/reg/2023/1114/oj
