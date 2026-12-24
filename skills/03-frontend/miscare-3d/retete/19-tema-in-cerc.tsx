"use client";
import { flushSync } from "react-dom";
import type { MouseEvent } from "react";

export function ButonTema({ schimba }: { schimba: () => void }) {
  const apasat = (e: MouseEvent<HTMLButtonElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect(); // merge și de la tastatură
    const x = left + width / 2, y = top + height / 2;
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { schimba(); return; }
    const radacina = document.documentElement;
    radacina.dataset.schimbTema = "";
    const t = document.startViewTransition(() => flushSync(schimba));
    const raza = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    t.ready.then(() => radacina.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raza}px at ${x}px ${y}px)`] }, { duration: 450, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }), () => {});
    void t.finished.finally(() => delete radacina.dataset.schimbTema);
  };
  return <button type="button" onClick={apasat} className="min-h-11 rounded-full border px-4">Schimbă tema</button>;
}
