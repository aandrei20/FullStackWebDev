"use client";
// Ilustrație .lottie. Fișierul .wasm se servește de pe domeniul tău, nu de pe un CDN.
import { DotLottieReact, setWasmUrl, type DotLottie } from "@lottiefiles/dotlottie-react";
import { useEffect, useRef, useState } from "react";
import { useMiscareRedusa, useVizibil } from "./nivel";

setWasmUrl("/dotlottie-player.wasm"); // copiat din node_modules/@lottiefiles/dotlottie-web/dist/

export default function Ilustratie({ src, descriere }: { src: string; descriere: string }) {
  const cutie = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<DotLottie | null>(null);
  const [oprit, setOprit] = useState(false);
  const redusa = useMiscareRedusa();
  const vizibil = useVizibil(cutie);
  const ruleaza = vizibil && !redusa && !oprit;
  useEffect(() => {
    if (!player) return;
    const aplica = () => { if (ruleaza) player.play(); else player.pause(); };
    aplica();
    player.addEventListener("load", aplica); // play() chemat înainte de încărcare se pierde
    return () => player.removeEventListener("load", aplica);
  }, [player, ruleaza]);
  return (
    <div ref={cutie} className="relative">
      <div role="img" aria-label={descriere}><DotLottieReact src={src} loop autoplay={false} dotLottieRefCallback={setPlayer} /></div>
      {!redusa && <button type="button" onClick={() => setOprit((v) => !v)} className="min-h-11 underline">{oprit ? "Pornește animația" : "Oprește animația"}</button>}
    </div>
  );
}
