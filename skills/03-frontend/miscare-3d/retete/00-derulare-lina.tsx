"use client";
// Lenis + ScrollTrigger, cu un singur motor de cadre (autoRaf). Doar pe site-uri de prezentare.
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import type { ReactNode } from "react";
import { ScrollTrigger } from "./gsap-baza";
import { useMiscareRedusa } from "./nivel";

function Legatura() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

export function DerulareLina({ children }: { children: ReactNode }) {
  const redusa = useMiscareRedusa();
  return (
    <>
      {/* frate, nu părinte: când se schimbă preferința, pagina nu se remontează */}
      {!redusa && <ReactLenis root options={{ autoRaf: true, anchors: true, lerp: 0.12 }}><Legatura /></ReactLenis>}
      {children}
    </>
  );
}
