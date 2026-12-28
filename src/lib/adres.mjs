/** Metinden adres parçası üretir: "Nasıl başladın?" → "nasıl-başladın". Yayımlanmış adresler buna bağlı, kuralı değiştirme. */
export const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, "").replace(/ /g, "-");

/** Aynı sayfada yinelenen metinlere sıra ekler: "dersler", "dersler-1". */
export function tekilSlug() {
  const say = new Map();
  return (metin) => {
    const ilk = slug(metin);
    let son = ilk;
    while (say.has(son)) {
      say.set(ilk, say.get(ilk) + 1);
      son = `${ilk}-${say.get(ilk)}`;
    }
    say.set(son, 0);
    return son;
  };
}
