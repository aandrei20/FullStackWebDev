"use client";
// Poveste pe scroll: imaginea stă pe loc (position: sticky), pașii trec pe lângă ea.
import { useRef, useState, type ReactNode } from "react";
import { ScrollTrigger, useGSAP } from "./gsap-baza";

export type Pas = { titlu: string; text: string; imagine: ReactNode };

export function PovestePasi({ pasi }: { pasi: Pas[] }) {
  const radacina = useRef<HTMLDivElement>(null);
  const [activ, setActiv] = useState(0);
  useGSAP(() => {
    radacina.current?.querySelectorAll<HTMLElement>("[data-pas]").forEach((el, i) =>
      ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (s) => { if (s.isActive) setActiv(i); } }));
  }, { scope: radacina });
  return (
    <div ref={radacina} className="grid gap-8 md:grid-cols-2">
      <div className="sticky top-0 hidden h-svh place-items-center md:grid" aria-hidden="true">
        {pasi.map((p, i) => (
          <div key={p.titlu} className={`col-start-1 row-start-1 transition-opacity duration-500 motion-reduce:transition-none ${i === activ ? "opacity-100" : "opacity-0"}`}>{p.imagine}</div>
        ))}
      </div>
      <ol>
        {pasi.map((p, i) => (
          <li key={p.titlu} data-pas aria-current={i === activ ? "step" : undefined} className="flex min-h-[70svh] flex-col justify-center gap-4">
            <h3 className="text-3xl">{p.titlu}</h3>
            <p>{p.text}</p>
            <div className="md:hidden">{p.imagine}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
