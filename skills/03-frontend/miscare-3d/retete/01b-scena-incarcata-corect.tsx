"use client";
// Tiparul pentru ORICE scenă 3D: posterul e elementul LCP, iar pachetul WebGL se descarcă
// doar dacă dispozitivul îl poate duce și doar după ce pagina s-a încărcat.
import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { useNivel } from "./nivel";

const Scena = dynamic(() => import("./01-hero-sticla"), { ssr: false });

export function CuPoster({ poster, children }: { poster: ReactNode; children: ReactNode }) {
  const nivel = useNivel();
  const [pornit, setPornit] = useState(false);
  const [gata, setGata] = useState(false);
  useEffect(() => {
    if (nivel === "minim") return;
    let id = 0;
    const porneste = () => { id = window.setTimeout(() => setPornit(true), 200); };
    if (document.readyState === "complete") porneste();
    else window.addEventListener("load", porneste, { once: true });
    return () => { window.clearTimeout(id); window.removeEventListener("load", porneste); };
  }, [nivel]);
  const arata3D = pornit && nivel !== "minim";
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden">
      <div className={`absolute inset-0 transition-opacity duration-700 ${gata && arata3D ? "opacity-0" : "opacity-100"}`}>{poster}</div>
      {arata3D && <Scena laPrimulCadru={() => setGata(true)} />}
      <div className="relative">{children}</div>
    </section>
  );
}
