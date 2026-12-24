// Componente de server: efectele sunt doar CSS, din scroll.css. Zero JavaScript trimis.
import type { CSSProperties, ReactNode } from "react";

export function TextCareSeAprinde({ children }: { children: string }) {
  return <p className="aprinde">{children.split(" ").map((c, i) => <span key={i}>{c} </span>)}</p>;
}
export function Dezvaluie({ children }: { children: ReactNode }) {
  return <div className="dezvaluie">{children}</div>;
}
export function BaraProgres() {
  return <div className="progres" aria-hidden="true" />;
}
export function Strat({ viteza, children, className }: { viteza: number; children: ReactNode; className?: string }) {
  return <div className={`strat ${className ?? ""}`} style={{ "--viteza": viteza } as CSSProperties}>{children}</div>;
}
export function Teanc({ carduri }: { carduri: { id: string; continut: ReactNode }[] }) {
  return <ul className="teanc">{carduri.map((c, i) => <li key={c.id} style={{ "--i": i } as CSSProperties}><div>{c.continut}</div></li>)}</ul>;
}
