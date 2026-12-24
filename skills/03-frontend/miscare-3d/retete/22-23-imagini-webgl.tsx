"use client";
// Imagini din pagină desenate în WebGL, cu undă la hover și îndoire după viteza derulării.
// Un singur canvas pentru toată galeria. <img> rămâne în HTML: SEO, alt, meniul de clic dreapta, rezervă.
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useNivel, usePrimulGest } from "./nivel";

const VERTEX = `varying vec2 vUv; uniform float uViteza;
void main(){ vUv = uv; vec3 p = position; p.y += sin(uv.x * 3.14159) * uViteza; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`;
const FRAGMENT = `varying vec2 vUv; uniform sampler2D uImagine; uniform float uHover, uTimp; uniform vec2 uAcoperire;
void main(){
  vec2 uv = (vUv - 0.5) * uAcoperire + 0.5; // același rezultat ca object-fit: cover
  uv += uHover * 0.02 * vec2(sin(uv.y * 14.0 + uTimp * 3.0), cos(uv.x * 14.0 + uTimp * 3.0));
  gl_FragColor = vec4(texture2D(uImagine, uv).rgb, 1.0);
  #include <colorspace_fragment>
}`;

function Plan({ src, cutie }: { src: string; cutie: RefObject<HTMLElement | null> }) {
  const textura = useTexture(src, (t) => { t.colorSpace = THREE.SRGBColorSpace; });
  const mesh = useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>>(null);
  const { size } = useThree();
  const ultim = useRef(0);
  useFrame(({ clock }, delta) => {
    const m = mesh.current, el = cutie.current;
    if (!m || !el) return;
    const r = el.getBoundingClientRect();
    m.visible = r.bottom > 0 && r.top < size.height;
    const viteza = THREE.MathUtils.clamp((window.scrollY - ultim.current) / Math.max(delta, 0.001) / 40000, -0.12, 0.12);
    ultim.current = window.scrollY;
    if (!m.visible) return;
    m.scale.set(r.width, r.height, 1);
    m.position.set(r.left + r.width / 2 - size.width / 2, size.height / 2 - r.top - r.height / 2, 0);
    const u = m.material.uniforms, poza = textura.image as { width: number; height: number };
    const raport = (r.width / r.height) / (poza.width / poza.height);
    u.uAcoperire.value.set(Math.min(raport, 1), Math.min(1 / raport, 1));
    u.uTimp.value = clock.elapsedTime;
    u.uHover.value = THREE.MathUtils.damp(u.uHover.value, el.matches(":hover, :focus-within") ? 1 : 0, 6, delta);
    u.uViteza.value = THREE.MathUtils.damp(u.uViteza.value, viteza, 8, delta);
  });
  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1, 1, 24, 1]} />
      <shaderMaterial vertexShader={VERTEX} fragmentShader={FRAGMENT} args={[{ uniforms: { uImagine: { value: textura }, uHover: { value: 0 }, uTimp: { value: 0 }, uViteza: { value: 0 }, uAcoperire: { value: new THREE.Vector2(1, 1) } } }]} />
    </mesh>
  );
}

/** Pune-l o dată în pagină. `cutii` sunt ref-urile spre elementele care conțin <img>. */
export default function ImaginiWebGL({ imagini }: { imagini: { src: string; cutie: RefObject<HTMLElement | null> }[] }) {
  if (useNivel(usePrimulGest()) !== "complet") return null; // rămân imaginile normale
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10">
      <Canvas orthographic dpr={[1, 1.5]} camera={{ position: [0, 0, 100], zoom: 1 }} gl={{ alpha: true }}>
        {imagini.map((i) => <Suspense key={i.src} fallback={null}><Plan {...i} /></Suspense>)}
      </Canvas>
    </div>
  );
}
