"use client";
// Baza tuturor rețetelor: preferința de mișcare, nivelul dispozitivului și „e pe ecran?”.
import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

function useMedia(interogare: string, peServer: boolean) {
  return useSyncExternalStore(
    (anunta) => {
      const m = window.matchMedia(interogare);
      m.addEventListener("change", anunta);
      return () => m.removeEventListener("change", anunta);
    },
    () => window.matchMedia(interogare).matches,
    () => peServer,
  );
}

/** Pe server presupunem mișcare redusă: HTML-ul inițial e varianta statică, completă. */
export const useMiscareRedusa = () => useMedia("(prefers-reduced-motion: reduce)", true);
export const useAreMouse = () => useMedia("(hover: hover) and (pointer: fine)", false);

export type Nivel = "minim" | "redus" | "complet";
type NavigatorExtins = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function areWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

let nivelMasurat: Nivel | undefined;
function masoara(): Nivel {
  if (nivelMasurat) return nivelMasurat;
  const n = navigator as NavigatorExtins;
  const memorie = n.deviceMemory ?? 8; // lipsește în Safari și Firefox
  const nuclee = n.hardwareConcurrency || 4;
  if (n.connection?.saveData || memorie <= 2 || !areWebGL()) nivelMasurat = "minim";
  else if (memorie <= 4 || nuclee <= 4 || window.matchMedia("(pointer: coarse)").matches) nivelMasurat = "redus";
  else nivelMasurat = "complet";
  return nivelMasurat;
}

const minim = (): Nivel => "minim";
/**
 * minim = poster, fără WebGL; redus = scenă simplă; complet = tot.
 * Măsurarea deschide un context WebGL: sute de milisecunde pe telefon, cu pagina blocată.
 * De aceea, până la `acum` nivelul e „minim”. O scenă pornită deja prin 01b îl poate chema fără argument.
 */
export function useNivel(acum = true): Nivel {
  const redusa = useMiscareRedusa();
  const nivel = useSyncExternalStore<Nivel>(() => () => {}, acum && !redusa ? masoara : minim, minim);
  return redusa ? "minim" : nivel;
}

const GESTURI = ["pointermove", "touchstart", "wheel", "keydown", "scroll"] as const;
/** Devine adevărat la primul gest al omului sau după `rezerva` ms. Atunci se măsoară și se descarcă scena, nu la încărcare. */
export function usePrimulGest(rezerva = 6000) {
  const [pornit, setPornit] = useState(false);
  useEffect(() => {
    let id = 0;
    const opreste = () => { window.clearTimeout(id); for (const g of GESTURI) window.removeEventListener(g, laGest); };
    const peste = (ms: number) => { opreste(); id = window.setTimeout(() => setPornit(true), ms); };
    const laGest = () => peste(200); // întâi răspunde pagina la gest, apoi vine munca grea
    if (window.scrollY > 0) peste(0); // pagina a fost redeschisă la mijloc
    else {
      for (const g of GESTURI) window.addEventListener(g, laGest, { passive: true });
      id = window.setTimeout(() => peste(0), rezerva);
    }
    return opreste;
  }, [rezerva]);
  return pornit;
}

/** Adevărat cât elementul e pe ecran și tabul e activ. Oprește buclele când nu se văd. */
export function useVizibil(ref: RefObject<Element | null>, marja = "100px") {
  const [vizibil, setVizibil] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let peEcran = false;
    const actualizeaza = () => setVizibil(peEcran && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => { peEcran = e.isIntersecting; actualizeaza(); }, { rootMargin: marja });
    io.observe(el);
    document.addEventListener("visibilitychange", actualizeaza);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", actualizeaza); };
  }, [ref, marja]);
  return vizibil;
}
