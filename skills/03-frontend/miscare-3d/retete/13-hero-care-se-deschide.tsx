"use client";
import { useRef, type ReactNode } from "react";
import { CU_MISCARE, gsap, useGSAP } from "./gsap-baza";

export function HeroCareSeDeschide({ media, children }: { media: ReactNode; children: ReactNode }) {
  const sectiune = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(CU_MISCARE, () => {
      gsap.timeline({ scrollTrigger: { trigger: sectiune.current, start: "top top", end: "bottom bottom", scrub: true } })
        .fromTo("[data-media]", { clipPath: "inset(22% 28% round 24px)" }, { clipPath: "inset(0% 0% round 0px)", ease: "none" })
        .fromTo("[data-text]", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, ease: "none", duration: 0.3 }, 0);
    });
  }, { scope: sectiune });
  return (
    <section ref={sectiune} className="relative h-[200svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden">
        <div data-media className="absolute inset-0 [&>*]:size-full [&>*]:object-cover">{media}</div>
        <div data-text className="relative">{children}</div>
      </div>
    </section>
  );
}
