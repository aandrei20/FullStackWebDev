"use client";
// Filtrare în care cardurile alunecă la locul nou, în loc să sară.
import { useRef, useState } from "react";
import { Flip, gsap, useGSAP } from "./gsap-baza";

type Element = { id: string; categorie: string; titlu: string };

export function FlipGrila({ elemente }: { elemente: Element[] }) {
  const grila = useRef<HTMLUListElement>(null);
  const stare = useRef<Flip.FlipState | null>(null);
  const [filtru, setFiltru] = useState("toate");
  const categorii = ["toate", ...new Set(elemente.map((e) => e.categorie))];
  useGSAP(() => {
    if (!stare.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(stare.current, {
      duration: 0.5, ease: "power2.inOut", absolute: true, stagger: 0.02,
      onEnter: (el) => gsap.fromTo(el, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.3 }),
    });
  }, { scope: grila, dependencies: [filtru] });
  const alege = (c: string) => { stare.current = Flip.getState(grila.current!.children); setFiltru(c); };
  return (
    <div>
      <div role="group" aria-label="Filtre" className="flex gap-2">
        {categorii.map((c) => <button key={c} type="button" aria-pressed={c === filtru} onClick={() => alege(c)} className="min-h-11 rounded-full border px-4 aria-pressed:bg-foreground aria-pressed:text-background">{c}</button>)}
      </div>
      <ul ref={grila} className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
        {elemente.map((e) => <li key={e.id} hidden={filtru !== "toate" && filtru !== e.categorie} className="rounded-xl border p-6">{e.titlu}</li>)}
      </ul>
    </div>
  );
}
