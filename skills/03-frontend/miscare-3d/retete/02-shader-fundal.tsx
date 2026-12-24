"use client";
// Gradient viu pe tot ecranul, în WebGL2 simplu: sub 3 KB, fără three.js.
import { useEffect, useRef } from "react";
import { useMiscareRedusa, useVizibil } from "./nivel";

const VERTEX = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uMarime; uniform float uTimp; uniform vec3 uA, uB, uC; out vec4 culoare;
void main(){
  vec2 p = (gl_FragCoord.xy * 2.0 - uMarime) / min(uMarime.x, uMarime.y);
  float t = uTimp * 0.12;
  for (float i = 1.0; i < 4.0; i++) {
    p.x += 0.55 / i * sin(i * 1.7 * p.y + t + i);
    p.y += 0.45 / i * cos(i * 1.4 * p.x - t * 1.3);
  }
  float a = 0.5 + 0.5 * sin(p.x + p.y), b = 0.5 + 0.5 * cos(p.x - p.y * 0.8);
  vec3 c = mix(mix(uA, uB, a), uC, b * 0.6);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; // fără benzi
  culoare = vec4(c, 1.0);
}`;
type Culoare = [number, number, number];

export function ShaderFundal({ culori }: { culori: [Culoare, Culoare, Culoare] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const vizibil = useVizibil(ref);
  const redusa = useMiscareRedusa();
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2", { antialias: false, alpha: false });
    if (!canvas || !gl) return; // rămâne gradientul CSS de sub canvas
    const program = gl.createProgram();
    for (const [tip, sursa] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const s = gl.createShader(tip)!;
      gl.shaderSource(s, sursa); gl.compileShader(s); gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); return; }
    gl.useProgram(program);
    const u = (n: string) => gl.getUniformLocation(program, n);
    (["uA", "uB", "uC"] as const).forEach((n, i) => gl.uniform3fv(u(n), culori[i]));
    let cadru = 0;
    const deseneaza = (ms: number) => {
      const scara = Math.min(devicePixelRatio, 1.5) * 0.6; // un fundal neclar nu are nevoie de rezoluție plină
      const l = Math.max(1, Math.round(canvas.clientWidth * scara)), h = Math.max(1, Math.round(canvas.clientHeight * scara));
      if (canvas.width !== l || canvas.height !== h) { canvas.width = l; canvas.height = h; gl.viewport(0, 0, l, h); }
      gl.uniform2f(u("uMarime"), l, h); gl.uniform1f(u("uTimp"), ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (vizibil && !redusa) cadru = requestAnimationFrame(deseneaza);
    };
    cadru = requestAnimationFrame(deseneaza);
    return () => { cancelAnimationFrame(cadru); gl.deleteProgram(program); };
  }, [culori, vizibil, redusa]);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full bg-[linear-gradient(135deg,#1d3557,#457b9d)]" />;
}
