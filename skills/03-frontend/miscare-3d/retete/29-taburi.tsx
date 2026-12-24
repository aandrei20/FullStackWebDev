"use client";
// Indicatorul alunecă între taburi. Tastatura urmează modelul WAI-ARIA: săgeți, Home, End.
import { motion, MotionConfig } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function Taburi({ taburi, eticheta }: { taburi: { nume: string; continut: ReactNode }[]; eticheta: string }) {
  const [activ, setActiv] = useState(0);
  const id = useId();
  const butoane = useRef<(HTMLButtonElement | null)[]>([]);
  const tasta = (e: KeyboardEvent) => {
    const n = taburi.length;
    const nou = { ArrowRight: (activ + 1) % n, ArrowLeft: (activ - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (nou === undefined) return;
    e.preventDefault(); setActiv(nou); butoane.current[nou]?.focus();
  };
  return (
    <MotionConfig reducedMotion="user">
      <div role="tablist" aria-label={eticheta} onKeyDown={tasta} className="flex gap-1">
        {taburi.map((t, i) => (
          <button key={t.nume} ref={(el) => { butoane.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === activ} tabIndex={i === activ ? 0 : -1} onClick={() => setActiv(i)} className="relative min-h-11 px-4">
            {i === activ && <motion.span layoutId={`${id}-indicator`} className="absolute inset-x-0 bottom-0 h-0.5 bg-current" transition={{ type: "spring", visualDuration: 0.3, bounce: 0.15 }} />}
            {t.nume}
          </button>
        ))}
      </div>
      {taburi.map((t, i) => <div key={t.nume} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== activ} tabIndex={0} className="py-4">{t.continut}</div>)}
    </MotionConfig>
  );
}
