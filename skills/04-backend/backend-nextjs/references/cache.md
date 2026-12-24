# Cache în Next.js 16

Cu `cacheComponents: true` (pornit de `create-next-app`), nimic nu intră în cache până nu ceri. Datele citite la cerere stau sub `<Suspense>`.

```ts
import { cacheLife, cacheTag } from "next/cache";

export async function produsePublice(categorie: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("produse", `categorie:${categorie}`);
  return db.select({ id: produse.id, nume: produse.nume }).from(produse).where(eq(produse.categorie, categorie));
}
```

După o scriere:

| Situație | Chemi |
|---|---|
| omul trebuie să-și vadă imediat modificarea (Server Action) | `updateTag("produse")` |
| se poate vedea versiunea veche câteva clipe | `revalidateTag("produse", "max")` |
| s-a schimbat o singură pagină, fără etichete | `revalidatePath("/produse")` |

## Reguli

- **Datele unui utilizator nu intră într-un cache comun.** În `"use cache"` nu poți citi `cookies()`. Dacă trimiți id-ul ca argument, fiecare utilizator are intrarea lui: o faci doar dacă merită.
- **Argumentele funcției sunt cheia.** Un obiect mare sau data curentă ca argument înseamnă că nu se potrivește niciodată.
- **Prețul și stocul de la plată** se citesc mereu proaspete.
- **Pe mai multe servere proprii**, cache-ul din memorie diferă de la unul la altul: https://nextjs.org/docs/app/guides/self-hosting

## Verificare

Rulezi `npm run build`: lista de rute arată ce e static și ce e dinamic. Schimbi un produs din admin și reîncarci pagina publică. Intri cu doi utilizatori în două browsere și compari paginile de cont.

Documentație: https://nextjs.org/docs/app/getting-started/caching · https://nextjs.org/docs/app/api-reference/directives/use-cache · https://nextjs.org/docs/app/api-reference/functions/updateTag
