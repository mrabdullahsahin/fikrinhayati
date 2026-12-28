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
