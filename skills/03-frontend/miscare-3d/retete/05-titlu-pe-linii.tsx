"use client";
// Titlu dezvăluit linie cu linie. Textul rămâne întreg pentru cititoarele de ecran și pentru Google.
import { useRef } from "react";
import { CU_MISCARE, gsap, SplitText, useGSAP } from "./gsap-baza";

export function TitluPeLinii({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(CU_MISCARE, () => {
      SplitText.create(ref.current, {
        type: "lines", mask: "lines", // masca ascunde linia fără elemente în plus
        autoSplit: true,              // reîmparte după încărcarea fontului și la redimensionare
        onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } }),
      });
    });
  }, { scope: ref });
  return <h2 ref={ref} className={className}>{children}</h2>;
}
