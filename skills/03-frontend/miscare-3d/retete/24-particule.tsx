"use client";
// Particule care se adună într-o formă. Mișcarea e calculată pe placa video, nu în JavaScript.
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useNivel, usePrimulGest, useVizibil } from "./nivel";

const VERTEX = `uniform float uProgres, uTimp, uPixel; attribute vec3 aImprastiat; attribute float aIntarziere; varying float vLumina;
void main(){
  float t = smoothstep(aIntarziere * 0.5, aIntarziere * 0.5 + 0.5, uProgres);
  vec3 p = mix(aImprastiat, position, t);
  p += 0.02 * sin(uTimp + aIntarziere * 30.0);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv; gl_PointSize = uPixel * 14.0 / -mv.z; vLumina = 0.5 + 0.5 * t;
}`;
const FRAGMENT = `uniform vec3 uCuloare; varying float vLumina;
void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(uCuloare * vLumina, 1.0);
  #include <colorspace_fragment>
}`;

// generator cu sămânță: același rezultat la fiecare randare
function aleator(samanta: number) { let s = samanta; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

function creeaza(numar: number) {
  const r = aleator(7), sursa = new THREE.TorusKnotGeometry(1, 0.35, 256, 48); // sau geometria modelului tău
  const varfuri = sursa.getAttribute("position");
  const forma = new Float32Array(numar * 3), haos = new Float32Array(numar * 3), intarziere = new Float32Array(numar), v = new THREE.Vector3();
  for (let i = 0; i < numar; i++) {
    v.fromBufferAttribute(varfuri, Math.floor(r() * varfuri.count)); v.toArray(forma, i * 3);
    v.set(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(9).toArray(haos, i * 3);
    intarziere[i] = r();
  }
  sursa.dispose();
  return { forma, haos, intarziere };
}

function Nor({ numar }: { numar: number }) {
  const date = useMemo(() => creeaza(numar), [numar]);
  const puncte = useRef<THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  useFrame(({ clock, gl }, delta) => {
    const p = puncte.current;
    if (!p) return;
    p.rotation.y += delta * 0.15;
    p.material.uniforms.uProgres.value = Math.min(1, p.material.uniforms.uProgres.value + delta / 2.5);
    p.material.uniforms.uTimp.value = clock.elapsedTime;
    p.material.uniforms.uPixel.value = gl.getPixelRatio();
  });
  return (
    <points ref={puncte} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[date.forma, 3]} />
        <bufferAttribute attach="attributes-aImprastiat" args={[date.haos, 3]} />
        <bufferAttribute attach="attributes-aIntarziere" args={[date.intarziere, 1]} />
      </bufferGeometry>
      <shaderMaterial vertexShader={VERTEX} fragmentShader={FRAGMENT} args={[{ uniforms: { uProgres: { value: 0 }, uTimp: { value: 0 }, uPixel: { value: 1 }, uCuloare: { value: new THREE.Color("#e9c46a") } } }]} />
    </points>
  );
}

export default function Particule() {
  const cutie = useRef<HTMLDivElement>(null);
  const vizibil = useVizibil(cutie);
  const nivel = useNivel(usePrimulGest());
  return (
    <div ref={cutie} aria-hidden="true" className="h-[70svh]">
      {nivel !== "minim" && <Canvas dpr={[1, 1.5]} frameloop={vizibil ? "always" : "never"} camera={{ position: [0, 0, 5] }}><Nor numar={nivel === "complet" ? 12000 : 3000} /></Canvas>}
    </div>
  );
}
