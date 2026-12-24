"use client";
// Obiect din sticlă. Se importă cu next/dynamic și ssr: false (vezi 01b).
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial, PerformanceMonitor } from "@react-three/drei";
import { useRef, useState } from "react";
import type { Mesh } from "three";
import { useNivel, useVizibil } from "./nivel";

function Obiect({ bogat }: { bogat: boolean }) {
  const mesh = useRef<Mesh>(null);
  useFrame((_, delta) => { if (mesh.current) mesh.current.rotation.y += delta * 0.25; });
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.36, bogat ? 160 : 90, bogat ? 32 : 18]} />
        {bogat
          ? <MeshTransmissionMaterial samples={6} resolution={512} thickness={0.6} roughness={0.08} chromaticAberration={0.05} ior={1.3} />
          : <meshPhysicalMaterial roughness={0.12} metalness={0.2} clearcoat={1} color="#c9d6df" />}
      </mesh>
    </Float>
  );
}

export default function HeroSticla({ laPrimulCadru, fundal = "#22303c" }: { laPrimulCadru?: () => void; fundal?: string }) {
  const cutie = useRef<HTMLDivElement>(null);
  const vizibil = useVizibil(cutie);
  const nivel = useNivel();
  const [dpr, setDpr] = useState(1.5);
  return (
    <div ref={cutie} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={dpr}
        frameloop={vizibil ? "always" : "never"}
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={() => requestAnimationFrame(() => laPrimulCadru?.())}
      >
        {/* Sticla arată ce e în spatele ei. Cu scena goală și transparentă iese neagră, deci fundalul e obligatoriu. */}
        <color attach="background" args={[fundal]} />
        <PerformanceMonitor flipflops={3} onIncline={() => setDpr(2)} onDecline={() => setDpr(1)} onFallback={() => setDpr(1)}>
          {/* ceva de refractat: fără formă în spate, sticla pare plastic */}
          <mesh position={[0, 0, -3]}><circleGeometry args={[1.9, 64]} /><meshBasicMaterial color="#e07a5f" /></mesh>
          <Obiect bogat={nivel === "complet"} />
          {/* Lumina e desenată local. `preset` ar descărca un HDR de pe un CDN străin. */}
          <Environment resolution={128} frames={1}>
            <color attach="background" args={[fundal]} />
            <Lightformer intensity={3} position={[0, 3, 3]} scale={[6, 1.5, 1]} />
            <Lightformer intensity={1.5} position={[-4, 0, 2]} scale={[1.5, 5, 1]} color="#ffd9b0" />
            <Lightformer intensity={1.5} position={[4, -1, 2]} scale={[1.5, 5, 1]} color="#b0d4ff" />
          </Environment>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
