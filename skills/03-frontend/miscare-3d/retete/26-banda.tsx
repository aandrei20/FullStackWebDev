"use client";
// Bandă care curge. Butonul de pauză nu e opțional: WCAG 2.2.2 îl cere peste 5 secunde.
import { useState } from "react";

export function Banda({ elemente, eticheta }: { elemente: string[]; eticheta: string }) {
  const [oprit, setOprit] = useState(false);
  const lista = elemente.map((e) => <li key={e} className="whitespace-nowrap">{e}</li>);
  return (
    <section aria-label={eticheta}>
      <div className="banda" data-oprit={oprit}><ul>{lista}</ul><ul aria-hidden="true">{lista}</ul></div>
      <button type="button" onClick={() => setOprit((v) => !v)} className="min-h-11 px-3 underline motion-reduce:hidden">{oprit ? "Pornește banda" : "Oprește banda"}</button>
    </section>
  );
}
