"use client";
// Scrollul scrie într-un ref, useFrame citește din el. Fără setState pe cadru.
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { ScrollTrigger, useGSAP } from "./gsap-baza";
import { useVizibil } from "./nivel";

const DRUM = new THREE.CatmullRomCurve3([[0, 1, 8], [5, 2, 3], [2, 3, -4], [-4, 1.5, 0]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
const tinta = new THREE.Vector3();

function Camera({ progres }: { progres: RefObject<number> }) {
  const lin = useRef(0);
  useFrame(({ camera }, delta) => {
    lin.current = THREE.MathUtils.damp(lin.current, progres.current, 5, delta); // la fel de lin la 60 și 120 Hz
    camera.position.copy(DRUM.getPoint(lin.current, tinta));
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

export default function CameraPeScroll() {
  const sectiune = useRef<HTMLElement>(null);
  const progres = useRef(0);
  const vizibil = useVizibil(sectiune);
  useGSAP(() => {
    ScrollTrigger.create({ trigger: sectiune.current, start: "top top", end: "bottom bottom", onUpdate: (s) => { progres.current = s.progress; } });
  }, { scope: sectiune });
  return (
    <section ref={sectiune} className="relative h-[300svh]">
      <div className="sticky top-0 h-svh" aria-hidden="true">
        <Canvas dpr={[1, 1.5]} frameloop={vizibil ? "always" : "never"} camera={{ position: [0, 1, 8], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 6, 3]} intensity={2} />
          <mesh position={[0, 0.75, 0]}><boxGeometry args={[1.5, 1.5, 1.5]} /><meshStandardMaterial color="#e07a5f" /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[6, 48]} /><meshStandardMaterial color="#3d405b" /></mesh>
          <Camera progres={progres} />
        </Canvas>
      </div>
    </section>
  );
}
