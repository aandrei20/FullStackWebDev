"use client";
// Intro scurt, o dată pe vizită. Conținutul e deja în pagină sub el, deci LCP nu așteaptă JavaScript.
import { useRef, useState } from "react";
import { gsap, useGSAP } from "./gsap-baza";

export function Intro({ marca }: { marca: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [gata, setGata] = useState(false);
  useGSAP(() => {
    let vazut = false;
    try { vazut = sessionStorage.getItem("intro") === "1"; sessionStorage.setItem("intro", "1"); } catch { /* stocare blocată: intro rulează și atât */ }
    if (vazut || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline({ onComplete: () => setGata(true) })
      .set(ref.current, { visibility: "visible" })
      .from("[data-marca]", { yPercent: 110, duration: 0.5, ease: "power3.out" })
      .to(ref.current, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "power3.inOut" }, "+=0.15");
  }, { scope: ref });
  if (gata) return null;
  return <div ref={ref} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-50 grid place-items-center bg-foreground text-background"><span className="overflow-hidden text-4xl"><span data-marca className="block">{marca}</span></span></div>;
}
