import adlar from "@/data/utm.json";

/**
 * Site dışında paylaşılan bağlantıya kaynağını ekler. Adlar utm.json'da durur.
 * Site içi bağlantılarda kullanma: okurun asıl geldiği yeri siler.
 */
export function utm(adres: string, yer: keyof typeof adlar) {
  const u = new URL(adres);
  for (const [k, v] of Object.entries(adlar[yer])) u.searchParams.set(`utm_${k}`, v);
  return u.href;
}

/**
 * Kurucunun kendi sitelerine giden bağlantı. UTM tıklama anında eklenir (Alt.astro);
 * arama motorları adresin sade hâlini görür. Tıklama ayrıca olay olarak sayılır.
 */
export const kendiSitem = (adres: string, hedef: string, yer: "hakkimizda" | "alt-bolum") => ({
  href: adres,
  "data-utm": new URL(utm(adres, yer)).search,
  ...disari(hedef, yer),
});

/** UTM'yi okuyamayacağımız adresler (GitHub, X, LinkedIn, e-posta): yalnızca tıklama sayılır. */
export const disari = (hedef: string, yer: string) => ({ "data-olay": "baglanti", "data-olay-hedef": hedef, "data-olay-yer": yer });
