"use client";
// Cortină între pagini. Nu o combina cu <ViewTransition> pe aceeași navigare.
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { gsap } from "./gsap-baza";

const Context = createContext<(href: string) => void>(() => {});

export function Cortina({ children }: { children: ReactNode }) {
  const panza = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const cale = usePathname();
  const inchisa = useRef(false);
  const mergi = (href: string) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { router.push(href); return; }
    if (inchisa.current) return;
    inchisa.current = true;
    gsap.fromTo(panza.current, { yPercent: 100, visibility: "visible" }, { yPercent: 0, duration: 0.45, ease: "power3.inOut", onComplete: () => router.push(href) });
  };
  useEffect(() => {
    if (!inchisa.current) return;
    const t = gsap.to(panza.current, { yPercent: -100, duration: 0.5, ease: "power3.inOut", onComplete: () => { inchisa.current = false; gsap.set(panza.current, { visibility: "hidden" }); } });
    return () => { t.progress(1); };
  }, [cale]);
  return <Context value={mergi}>{children}<div ref={panza} aria-hidden="true" className="invisible fixed inset-0 z-50 bg-foreground" /></Context>;
}

export function LegaturaCuCortina({ href, onClick, ...rest }: ComponentProps<"a"> & { href: string }) {
  const mergi = useContext(Context);
  return <a href={href} {...rest} onClick={(e) => {
    onClick?.(e);
    // Ctrl/Cmd+clic, clic din mijloc și linkurile externe rămân ale browserului
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !href.startsWith("/") || href === location.pathname) return;
    e.preventDefault(); mergi(href);
  }} />;
}
