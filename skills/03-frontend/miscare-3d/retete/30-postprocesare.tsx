"use client";
// Finisaj de film. Cere three < 0.188 (limita pachetului `postprocessing`).
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useRef } from "react";
import { useNivel, useVizibil } from "./nivel";

export default function ScenaCuFinisaj() {
  const cutie = useRef<HTMLDivElement>(null);
  const vizibil = useVizibil(cutie);
  const nivel = useNivel();
  return (
    <div ref={cutie} aria-hidden="true" className="h-[70svh] bg-black">
      <Canvas dpr={[1, 1.5]} frameloop={vizibil ? "demand" : "never"} gl={{ antialias: false }} camera={{ position: [0, 0, 4] }}>
        <color attach="background" args={["#0b0b10"]} />
        <mesh><icosahedronGeometry args={[1, 4]} /><meshStandardMaterial color="#222" emissive="#ff7b54" emissiveIntensity={6} /></mesh>
        <directionalLight position={[2, 3, 4]} />
        {/* pe nivel redus, efectele costă mai mult decât scena: le scoatem */}
        {nivel === "complet" && (
          <EffectComposer multisampling={4}>
            {/* strălucește doar ce are luminanță peste prag: culoarea emissive înmulțită cu intensitatea */}
            <Bloom mipmapBlur intensity={0.8} luminanceThreshold={1} />
            <Noise premultiply blendFunction={BlendFunction.SCREEN} opacity={0.25} />
            <Vignette offset={0.25} darkness={0.7} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
