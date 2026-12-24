"use client";
// Imagini succesive desenate pe canvas, în ritmul derulării. Cadrele: ffmpeg -i film.mp4 -vf "fps=12,scale=1280:-2" cadru-%03d.webp
import { useRef } from "react";
import { CU_MISCARE, gsap, useGSAP } from "./gsap-baza";

type Props = { cadre: number; adresa: (i: number) => string; alt: string; latime: number; inaltime: number };

export function SecventaCadre({ cadre, adresa, alt, latime, inaltime }: Props) {
  const sectiune = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useGSAP(() => {
    const ctx = canvas.current!.getContext("2d")!;
    const imagini: (HTMLImageElement | undefined)[] = [];
    let curent = 0, anulat = false;
    const deseneaza = () => {
      let i = curent; // dacă un cadru nu a sosit, îl arătăm pe cel mai apropiat dinainte
      while (i > 0 && !imagini[i]?.complete) i--;
      const img = imagini[i];
      if (img?.complete && img.naturalWidth) ctx.drawImage(img, 0, 0, latime, inaltime);
    };
    const incarca = (i: number) => new Promise<void>((gata) => {
      const img = new Image();
      img.onload = () => { if (!anulat) deseneaza(); gata(); };
      img.onerror = () => gata();
      img.src = adresa(i); imagini[i] = img;
    });
    void incarca(0);
    gsap.matchMedia().add(CU_MISCARE, () => {
      const pas = window.matchMedia("(max-width: 767px)").matches ? 2 : 1; // jumătate din cadre pe telefon
      const io = new IntersectionObserver(async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        for (let i = pas; i < cadre && !anulat; i += pas * 6) await Promise.all(Array.from({ length: 6 }, (_, k) => i + k * pas).filter((k) => k < cadre).map(incarca));
      }, { rootMargin: "100%" });
      io.observe(sectiune.current!);
      const stare = { i: 0 };
      gsap.to(stare, { i: cadre - 1, ease: "none", onUpdate: () => { curent = Math.round(stare.i / pas) * pas; deseneaza(); }, scrollTrigger: { trigger: sectiune.current, start: "top top", end: "bottom bottom", scrub: true } });
      return () => io.disconnect();
    });
    return () => { anulat = true; };
  }, { scope: sectiune, dependencies: [cadre, adresa, latime, inaltime] });
  return (
    <section ref={sectiune} className="relative h-[300svh] motion-reduce:h-auto">
      <canvas ref={canvas} width={latime} height={inaltime} role="img" aria-label={alt} className="sticky top-0 h-svh w-full object-cover motion-reduce:static motion-reduce:h-auto" />
    </section>
  );
}
