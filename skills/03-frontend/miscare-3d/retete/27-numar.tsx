"use client";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export function Numar({ valoare, limba = "ro-RO" }: { valoare: number; limba?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const vazut = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const redusa = useReducedMotion();
  const final = new Intl.NumberFormat(limba).format(valoare);
  useEffect(() => {
    const el = ref.current;
    if (!el || !vazut || redusa) return;
    const format = new Intl.NumberFormat(limba, { maximumFractionDigits: 0 });
    const a = animate(0, valoare, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { el.textContent = format.format(v); }, onComplete: () => { el.textContent = final; } });
    return () => { a.stop(); el.textContent = final; };
  }, [vazut, redusa, valoare, limba, final]);
  return <><span className="sr-only">{final}</span><span ref={ref} aria-hidden="true" className="tabular-nums">{final}</span></>;
}
