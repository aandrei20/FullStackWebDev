"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "./gsap-baza";

export function Magnetic({ children, forta = 0.3 }: { children: ReactNode; forta?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ref.current!;
      const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" }), y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
      const misca = (e: PointerEvent) => {
        const r = el.getBoundingClientRect(), dx = Number(gsap.getProperty(el, "x")), dy = Number(gsap.getProperty(el, "y"));
        x((e.clientX - (r.left - dx + r.width / 2)) * forta); y((e.clientY - (r.top - dy + r.height / 2)) * forta);
      };
      const pleaca = () => { x(0); y(0); };
      el.addEventListener("pointermove", misca); el.addEventListener("pointerleave", pleaca);
      return () => { el.removeEventListener("pointermove", misca); el.removeEventListener("pointerleave", pleaca); };
    });
  }, { scope: ref, dependencies: [forta] });
  return <span ref={ref} className="inline-block">{children}</span>;
}
