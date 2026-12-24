"use client";
// Tiparul pentru ORICE scenă 3D: posterul e elementul LCP, iar pachetul WebGL se descarcă
// doar dacă dispozitivul îl poate duce și doar la primul gest: la încărcare ar bloca pagina.
import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { useNivel, usePrimulGest } from "./nivel";

const Scena = dynamic(() => import("./01-hero-sticla"), { ssr: false });

export function CuPoster({ poster, children }: { poster: ReactNode; children: ReactNode }) {
  const nivel = useNivel(usePrimulGest());
  const [gata, setGata] = useState(false);
  const arata3D = nivel !== "minim";
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden">
      <div className={`absolute inset-0 transition-opacity duration-700 ${gata && arata3D ? "opacity-0" : "opacity-100"}`}>{poster}</div>
      {arata3D && <Scena laPrimulCadru={() => setGata(true)} />}
      <div className="relative">{children}</div>
    </section>
  );
}
