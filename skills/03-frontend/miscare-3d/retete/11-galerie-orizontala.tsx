"use client";
// Pe desktop derularea verticală mută galeria pe orizontală. Pe telefon și cu mișcare redusă: glisare nativă.
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "./gsap-baza";

export function GalerieOrizontala({ children, eticheta }: { children: ReactNode; eticheta: string }) {
  const sectiune = useRef<HTMLElement>(null);
  const sina = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const el = sina.current!;
      const distanta = () => el.scrollWidth - document.documentElement.clientWidth;
      gsap.set(el, { overflow: "visible" });
      const tween = gsap.to(el, {
        x: () => -distanta(), ease: "none", // „none” e obligatoriu: altfel ritmul nu mai urmează mâna
        scrollTrigger: { trigger: sectiune.current, pin: true, scrub: true, start: "top top", end: () => `+=${distanta()}`, invalidateOnRefresh: true },
      });
      // Cu Tab, browserul nu știe să ajungă la un card mutat cu transform: îl aducem noi.
      const laFocus = (e: FocusEvent) => {
        const st = tween.scrollTrigger!;
        const card = (e.target as HTMLElement).getBoundingClientRect(), baza = el.getBoundingClientRect();
        window.scrollTo({ top: st.start + Math.min(Math.max(card.left - baza.left - 64, 0), distanta()) });
      };
      el.addEventListener("focusin", laFocus);
      return () => el.removeEventListener("focusin", laFocus);
    });
  }, { scope: sectiune });
  return (
    <section ref={sectiune} aria-label={eticheta} className="overflow-hidden">
      <div ref={sina} tabIndex={0} role="group" aria-label={eticheta} className="flex snap-x snap-mandatory gap-6 overflow-x-auto p-6 md:h-svh md:snap-none md:items-center [&>*]:shrink-0 [&>*]:snap-center">{children}</div>
    </section>
  );
}
