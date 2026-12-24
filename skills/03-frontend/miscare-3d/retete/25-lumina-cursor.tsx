"use client";
// Lumină care urmărește cursorul, prin două variabile CSS. Stilul e în scroll.css (.lumina).
import type { PointerEvent, ReactNode } from "react";

export function CuLumina({ children, className }: { children: ReactNode; className?: string }) {
  const misca = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return <div onPointerMove={misca} className={`lumina ${className ?? ""}`}>{children}</div>;
}
