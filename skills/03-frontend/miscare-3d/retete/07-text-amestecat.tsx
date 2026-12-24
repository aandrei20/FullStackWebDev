"use client";
// Literele se amestecă, apoi se așază. Textul final e în HTML de la început.
import { useRef } from "react";
import { CU_MISCARE, gsap, useGSAP } from "./gsap-baza";

export function TextAmestecat({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(CU_MISCARE, () => {
      gsap.to(ref.current, { duration: 1.1, scrambleText: { text: children, chars: "upperCase", speed: 0.5 }, scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
    });
  }, { scope: ref, dependencies: [children] });
  return <><span className="sr-only">{children}</span><span ref={ref} aria-hidden="true" className="font-mono">{children}</span></>;
}
