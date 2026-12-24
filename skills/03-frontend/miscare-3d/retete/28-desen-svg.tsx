"use client";
import { useRef } from "react";
import { CU_MISCARE, gsap, useGSAP } from "./gsap-baza";

export function DesenSvg({ contur, tinta, titlu }: { contur: string; tinta: string; titlu: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(CU_MISCARE, () => {
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 35%", scrub: 0.5 } })
        .from("path", { drawSVG: "0%", ease: "none" })
        .to("path", { morphSVG: tinta, ease: "power1.inOut" });
    });
  }, { scope: ref, dependencies: [contur, tinta] });
  return <svg ref={ref} viewBox="0 0 200 200" role="img" aria-label={titlu} className="w-64" fill="none" stroke="currentColor" strokeWidth="3"><path d={contur} /></svg>;
}
