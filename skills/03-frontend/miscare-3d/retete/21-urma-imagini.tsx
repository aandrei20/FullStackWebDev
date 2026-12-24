"use client";
// Imagini care apar în urma cursorului. Decorative: pe telefon și cu mișcare redusă nu există.
import { useRef } from "react";
import { gsap, useGSAP } from "./gsap-baza";

export function UrmaImagini({ imagini }: { imagini: string[] }) {
  const zona = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const parinte = zona.current!.parentElement!;
      const poze = gsap.utils.toArray<HTMLElement>("img", zona.current);
      let i = 0, ux = 0, uy = 0;
      const misca = (e: PointerEvent) => {
        if (Math.hypot(e.clientX - ux, e.clientY - uy) < 90) return; // o imagine la fiecare 90 px
        ux = e.clientX; uy = e.clientY;
        const r = parinte.getBoundingClientRect(), img = poze[i++ % poze.length];
        gsap.timeline({ defaults: { overwrite: true } })
          .set(img, { x: e.clientX - r.left, y: e.clientY - r.top, xPercent: -50, yPercent: -50, zIndex: i, autoAlpha: 1, scale: 0.8 })
          .to(img, { scale: 1, duration: 0.3, ease: "power2.out", overwrite: false })
          .to(img, { autoAlpha: 0, duration: 0.4, overwrite: false }, 0.5);
      };
      parinte.addEventListener("pointermove", misca);
      return () => parinte.removeEventListener("pointermove", misca);
    });
  }, { scope: zona, dependencies: [imagini] });
  return (
    <div ref={zona} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element -- miniaturi decorative, deja mici */}
      {imagini.map((src) => <img key={src} src={src} alt="" loading="lazy" className="invisible absolute left-0 top-0 w-40" />)}
    </div>
  );
}
