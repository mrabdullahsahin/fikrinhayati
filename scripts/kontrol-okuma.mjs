/**
 * Okuma sayfası verisini röportaj metniyle karşılaştırır.
 *   node scripts/kontrol-okuma.mjs
 * Soru sayısı tutmalı, özet cevapta birebir geçmeli, kenardaki rakam cevapta olmalı.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";

const KOK = "src/content/posts", VERI = "src/data/okuma";
const BOLUMLER = ["Tanışma", "Fikir ve ekip", "İlk müşteri", "Ürün", "Büyüme", "Para", "Dersler"];

const bosluk = (s) => s.replace(/\s+/g, " ").trim();

/** Yalnızca markdown imlerini kaldırır, kelimelere ve noktalamaya dokunmaz. */
export const duz = (md) =>
  bosluk(
    md
      .replace(/\{\{<\s*a_blank\s+title="([^"]*)"\s+url="[^"]*"\s*>\}\}/g, "$1")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]*)\]\((?:<[^>]*>|[^)]*)\)/g, "$1")
      .replace(/<\/?[a-z][^>]*>/gi, " ")
      .replace(/^\s*(?:>|#{1,6}|[-*]|\d+\.)\s+/gm, " ")
      .replace(/^---\s*$/gm, " ")
      .replace(/[*`]/g, "")
      .replace(/(?<![\p{L}\d])_|_(?![\p{L}\d])/gu, ""),
  );

/** Her röportajın altındaki ortak iletişim notu cevabın parçası sayılmaz. */
const notsuz = (md) => md.replace(/\n---\s*\n[^#]*?\n---\s*$/, "\n");

export function sorular(id) {
  const govde = readFileSync(`${KOK}/${id}/index.md`, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "").trim();
  const parca = govde.split(/^#{5}\s+(.+?)\s*#*$/m);
  const liste = [];
  for (let i = 1; i < parca.length; i += 2) liste.push({ soru: duz(parca[i]), cevap: duz(notsuz(parca[i + 1].trim())) });
  return liste;
}

if (process.argv[1]?.endsWith("kontrol-okuma.mjs")) {
  const hatalar = [], verisiz = [];
  let soruSayisi = 0, notSayisi = 0;
  const idler = readdirSync(KOK, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const id of idler) {
    if (!existsSync(`${VERI}/${id}.json`)) { verisiz.push(id); continue; }
    const hata = (m) => hatalar.push(`${id}: ${m}`);
    const veri = JSON.parse(readFileSync(`${VERI}/${id}.json`, "utf8")), kaynak = sorular(id);
    if (veri.length !== kaynak.length) { hata(`${kaynak.length} soru var, veride ${veri.length} kayıt var`); continue; }
    const acilan = [];
    veri.forEach((v, i) => {
      const { soru, cevap } = kaynak[i], yer = `${i + 1}. soru (${soru.slice(0, 50)})`;
      soruSayisi++;
      if (!BOLUMLER.includes(v.bolum)) hata(`${yer}: bilinmeyen bölüm "${v.bolum}"`);
      if (acilan.at(-1) !== v.bolum) {
        if (acilan.includes(v.bolum)) hata(`${yer}: "${v.bolum}" bölümü ikinci kez açılıyor`);
        acilan.push(v.bolum);
      }
      if (!v.kisa || v.kisa.split(" ").length > 5) hata(`${yer}: kısa etiket boş ya da uzun`);
      if (!v.ozet && cevap) hata(`${yer}: özet boş`);
      if (v.ozet && !cevap.includes(bosluk(v.ozet))) hata(`${yer}: özet cevapta birebir geçmiyor`);
      if (v.not) {
        notSayisi++;
        if (!v.not.ne || !cevap.includes(bosluk(v.not.rakam))) hata(`${yer}: "${v.not.rakam}" cevapta geçmiyor`);
      }
    });
    if (veri.filter((v) => v.not).length > 7) hata("yediden fazla kenar notu var");
  }
  for (const f of readdirSync(VERI)) if (f.endsWith(".json") && !idler.includes(f.slice(0, -5))) hatalar.push(`${f}: böyle bir röportaj yok`);
  if (verisiz.length) console.log("Okuma verisi olmayan röportajlar (bölümsüz gösterilir):\n" + verisiz.join("\n"));
  if (hatalar.length) { console.error(hatalar.join("\n")); process.exit(1); }
  console.log(`${idler.length - verisiz.length} röportaj, ${soruSayisi} soru, ${notSayisi} kenar notu metinle uyuşuyor.`);
}
