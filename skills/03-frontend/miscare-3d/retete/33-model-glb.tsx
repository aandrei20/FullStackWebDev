"use client";
// Model GLB (din Blender sau descărcat) pe care omul îl învârte. Se importă cu next/dynamic și ssr: false (vezi 01b).
// Fișierul trece întâi prin gltf-transform cu --compress meshopt: decodorul e în pachet, nu vine de pe un CDN.
import { Bounds, ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import { AgXToneMapping } from "three";
import { useVizibil } from "./nivel";

type Props = { adresa: string; alt: string; laPrimulCadru?: () => void };

function Model({ adresa, laIncarcare }: { adresa: string; laIncarcare?: () => void }) {
  const { scene } = useGLTF(adresa, false); // false: fără Draco, al cărui decodor s-ar lua de pe gstatic.com
  useEffect(() => { // rulează abia după ce modelul a sosit, deci posterul nu dispare peste un canvas gol
    const id = requestAnimationFrame(() => laIncarcare?.());
    return () => cancelAnimationFrame(id);
  }, [laIncarcare]);
  return <primitive object={scene} />;
}

export default function ModelGlb({ adresa, alt, laPrimulCadru }: Props) {
  const cutie = useRef<HTMLDivElement>(null);
  const vizibil = useVizibil(cutie);
  return (
    // pan-y: degetul mișcat pe verticală derulează pagina, pe orizontală învârte modelul
    <div ref={cutie} role="img" aria-label={alt} className="absolute inset-0 [&_*]:touch-pan-y!">
      <Canvas
        dpr={[1, 2]}
        frameloop={vizibil ? "demand" : "never"} // desenează doar când se schimbă ceva
        camera={{ position: [2.6, 2.3, 3], fov: 35 }}
        gl={{ toneMapping: AgXToneMapping }} // aceeași redare a culorilor ca în Blender
      >
        <Suspense fallback={null}>
          <Bounds fit clip margin={1.15}><Model adresa={adresa} laIncarcare={laPrimulCadru} /></Bounds>
          <ContactShadows frames={1} position={[0, -0.02, 0]} opacity={0.45} blur={2.2} scale={6} />
          <Environment resolution={128} frames={1}>
            <Lightformer intensity={4} position={[-3, 4, 3]} scale={[4, 4, 1]} color="#ffeedd" />
            <Lightformer intensity={1.2} position={[4, 1, 2]} scale={[3, 4, 1]} color="#cfe3ff" />
            <Lightformer intensity={3} position={[0, 3, -4]} scale={[5, 2, 1]} />
          </Environment>
        </Suspense>
        <OrbitControls makeDefault enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={1.35} />
      </Canvas>
    </div>
  );
}
