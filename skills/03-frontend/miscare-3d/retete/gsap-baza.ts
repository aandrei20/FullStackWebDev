"use client";
// Un singur loc în care se înregistrează pluginurile GSAP. Imporți gsap DOAR de aici.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin, Flip, DrawSVGPlugin, MorphSVGPlugin);

export const CU_MISCARE = "(prefers-reduced-motion: no-preference)";
export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
