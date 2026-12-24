// Același `name` pe pagina cu lista și pe pagina de detaliu: browserul mută elementul între ele.
import { ViewTransition, type ReactNode } from "react";

export function ElementComun({ nume, children }: { nume: string; children: ReactNode }) {
  return <ViewTransition name={nume} share="element-comun" default="none">{children}</ViewTransition>;
}
// Lista:   <Link href={`/proiecte/${p.slug}`}><ElementComun nume={`proiect-${p.slug}`}><Image … /></ElementComun></Link>
// Detaliu: <ElementComun nume={`proiect-${slug}`}><Image … /></ElementComun>
