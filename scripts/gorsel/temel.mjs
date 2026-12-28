/** Görsel betiklerinin ortak parçaları: röportaj verisi, yazı tipi, çizim, sığdırma, önbellek. */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import { slug } from "github-slugger";
import satori from "satori";
import sharp from "sharp";

export const KOK = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const yol = (...p) => join(KOK, ...p);
export const RENK = { beyaz: "#ffffff", krem: "#fffddb", sari: "#ffd600", metin: "#17181b", cizgi: "#dcdcd8" };
export const ADRES = "fikrinhayati.com";

/* ---------- Röportajlar ---------- */

const AYLAR = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(" ");
const alan = (bas, ad) =>
  bas.match(new RegExp(`^${ad}:[ \\t]*(.*)$`, "m"))?.[1].trim().replace(/^(["'])(.*)\1$/, "$2") ?? "";

/** Markdown imlerini atar, kelimelere dokunmaz. */
const duz = (md) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[*_`]/g, "");
const tirnak = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
const tipografik = (s) => s.replace(/'/g, "’").replace(/(^|[\s(])"/g, "$1“").replace(/"/g, "”");

/** Ubuntu Sans'ta lira simgesi yok; görsellerde "90 ₺" yerine "90 TL" yazılır. */
const lira = (s) => (s || "").replace(/₺\s*(\d[\d.,]*)/g, "$1 TL").replace(/₺/g, "TL");

const ENUZUN = 190;

/**
 * Alıntının röportajdaki tam cümlesini, yazıldığı gibi getirir. Verideki parça cümlenin
 * ortasından başlıyorsa başı da alınır. Röportajda yoksa hata verir.
 */
export function cumle(parca, govde) {
  const paragraflar = govde.split(/\n+/).filter((p) => !/^#/.test(p)).map((p) => duz(p).replace(/\s+/g, " ").trim());
  const ara = tirnak(parca).trim().toLocaleLowerCase("tr");
  for (const p of paragraflar) {
    // Küçük harfe çevirmek "İ"yi uzatabildiği için karşılaştırma harf harf yapılır.
    const harf = [...tirnak(p)].map((h) => h.toLocaleLowerCase("tr"));
    const hedef = [...ara];
    const yer = harf.findIndex((_, i) => hedef.every((h, k) => harf[i + k] === h));
    if (yer < 0) continue;
    const ham = [...p];
    const biter = (i) => /[.!?]/.test(ham[i]) && ham[i + 1] === " " && /[A-ZÇĞİÖŞÜ“"0-9]/.test(ham[i + 2] ?? "");
    let bas = yer, son = yer + hedef.length;
    while (bas > 0 && !biter(bas - 2)) bas--;
    while (son < ham.length && !biter(son - 1)) son++;
    const tam = ham.slice(bas, son).join("").trim();
    if (tam.length <= ENUZUN) return tipografik(tam);
    const kesit = ham.slice(yer, yer + hedef.length).join("").trim();
    return tipografik((yer > bas ? "… " : "") + kesit);
  }
  throw new Error(`Bu cümle röportajda geçmiyor: ${parca}`);
}

/** Yayındaki röportajlar, yeniden eskiye. */
export function roportajlar() {
  const kok = yol("src/content/posts");
  const projeler = JSON.parse(readFileSync(yol("src/data/projeler.json"), "utf8"));
  return readdirSync(kok, { withFileTypes: true })
    .map((d) => (d.isDirectory() ? join(d.name, "index.md") : d.name))
    .filter((f) => /\.md$/.test(f) && !/^-/.test(f) && existsSync(join(kok, f)))
    .map((f) => {
      const ham = readFileSync(join(kok, f), "utf8").replace(/\r\n/g, "\n");
      const [, bas, govde] = ham.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [, "", ham];
      const id = slug(f.replace(/(?:[\\/]index)?\.md$/, ""));
      const p = projeler[id] ?? {};
      const [yil, ay] = alan(bas, "date").split("-").map(Number);
      const baslik = lira(p.baslik) || alan(bas, "title");
      const kaynak = p.ders || p.zorluk;
      return {
        id,
        taslak: alan(bas, "draft") === "true",
        tarih: alan(bas, "date"),
        ay: ay ? `${AYLAR[ay - 1]} ${yil}` : "",
        kapak: yol("public", alan(bas, "image")),
        ad: p.ad || alan(bas, "title"),
        kisi: (p.kisi || "").replace(/, ([^,]+)$/, " ve $1"),
        tur: p.tur || "",
        baslik,
        ekipSayi: p.ekipSayi || 0,
        ekip: p.ekip || "", gelir: lira(p.gelir), gider: lira(p.gider),
        rakam: lira(p.rakam),
        rakamNe: lira(p.rakamNe),
        kunye: (p.kunye || []).filter(([k, v]) => k && v).map(([k, v]) => [k, lira(v)]),
        alinti: () => (kaynak ? cumle(kaynak, govde) : ""),
        adres: `https://${ADRES}/blog/${id}/`,
      };
    })
    .filter((r) => !r.taslak)
    .sort((a, b) => (a.tarih < b.tarih ? 1 : -1));
}

/* ---------- Çizim ---------- */

const AGIRLIK = [500, 700, 800];
const tipDosyasi = (alt, a) =>
  readFileSync(yol(`node_modules/@fontsource/ubuntu-sans/files/ubuntu-sans-${alt}-${a}-normal.woff`));
// Latin ve latin-ext ayrı adla yüklenir; harf ilkinde yoksa ikincisinden alınır.
const fonts = AGIRLIK.flatMap((weight) => [
  { name: "Ubuntu Sans", data: tipDosyasi("latin", weight), weight, style: "normal" },
  { name: "Ubuntu Sans Ek", data: tipDosyasi("latin-ext", weight), weight, style: "normal" },
]);
const GOVDE = { fontFamily: "Ubuntu Sans, Ubuntu Sans Ek", color: RENK.metin, fontWeight: 500 };

const eksikHarf = async (_dil, metin) => {
  throw new Error(`Yazı tipinde olmayan harf: ${metin}`);
};

/** Küçük öğe kurucusu. Çocuğu olan her kutu flex olur. */
export const h = (type, style = {}, ...cocuk) => {
  const c = cocuk.flat().filter((x) => x !== null && x !== undefined && x !== false && x !== "");
  return { type, props: { style: { display: "flex", boxSizing: "border-box", ...style }, children: c.length === 1 ? c[0] : c } };
};
export const sutun = (style, ...c) => h("div", { flexDirection: "column", ...style }, ...c);
export const satir = (style, ...c) => h("div", style, ...c);
/** Kısa sayı ile birimi ("6 ayda", "15 dolar") ayrılmaz, son satırda tek kısa kelime kalmaz. */
const bitistir = (s) => s
  .replace(/(?<![\d.,])(\d{1,2}) (?=\p{L})/gu, "$1\u00a0")
  .replace(/App Store/g, "App\u00a0Store")
  .replace(/ (\S+) (\S+)$/, (t, a, b) => (a.length + b.length <= 13 ? ` ${a}\u00a0${b}` : t));
export const yazi = (metin, fontSize, style = {}) =>
  h("div", {
    display: "block", fontSize, lineHeight: 1.12, fontWeight: 700,
    letterSpacing: fontSize > 40 ? "-0.022em" : "-0.005em", ...style,
  }, bitistir(metin));

/** Görseli çizileceği ölçüde hazırlar; oranını korur, hiçbir yerini kesmez. */
export async function gorsel(dosya, width, style = {}) {
  const im = sharp(dosya).rotate();
  const { width: g, height: y, orientation = 1 } = await sharp(dosya).metadata();
  const oran = orientation > 4 ? g / y : y / g;
  const height = Math.round(width * oran);
  const veri = await im.resize(width, height).png().toBuffer();
  return {
    type: "img",
    props: { src: `data:image/png;base64,${veri.toString("base64")}`, width, height, style: { width, height, flexShrink: 0, ...style } },
  };
}
export const logo = (width, style) => gorsel(yol("public/images/logo.png"), width, style);

/**
 * Yazıyı genişlik ve yükseklik sınırına sığan en büyük boyda verir.
 * Kelime bölünmez; en uzun kelime de satıra sığmak zorundadır.
 */
export async function sigdir(metin, { en, boy, enBuyuk, enKucuk = 26, ...ek }) {
  const style = { textWrap: "balance", ...ek };
  for (let punto = enBuyuk; punto >= enKucuk; punto -= 2) {
    const olc = await boyut(yazi(metin, punto, style), en);
    if (olc.height > boy) continue;
    const uzun = Math.max(...await Promise.all(bitistir(metin).split(/ +/).map(async (k) => (await boyut(yazi(k, punto, style))).width)));
    if (uzun <= en) return yazi(metin, punto, { width: en, ...style });
  }
  throw new Error(`Sığmadı (${en}x${boy}): ${metin}`);
}

/** Bir öğenin doğal ölçüsü. En verilmezse tek satırdaki genişliği ölçülür. */
export async function boyut(oge, en) {
  const svg = await satori(h("div", { ...GOVDE, ...(en ? { width: en } : {}) }, oge), {
    fonts, embedFont: false, loadAdditionalAsset: eksikHarf, ...(en ? { width: en } : { height: 1000 }),
  });
  const [, width, height] = svg.match(/width="([\d.]+)" height="([\d.]+)"/).map(Number);
  return { width, height };
}

/** Kareyi çizer. Kenar payının dışına taşan yazı ya da görsel varsa hata verir. */
export async function ciz(oge, width, height, { pay = 24, zemin = RENK.beyaz, ust = pay, alt = pay } = {}) {
  const tasan = [];
  const svg = await satori(h("div", { ...GOVDE, width, height, background: zemin }, oge), {
    width, height, fonts, loadAdditionalAsset: eksikHarf,
    onStyleError: (e) => { throw e; },
    onNodeDetected: (n) => {
      if (!n.textContent && n.type !== "img") return;
      if (n.left < pay - 1 || n.top < ust - 1 || n.left + n.width > width - pay + 1 || n.top + n.height > height - alt + 1)
        tasan.push(`${n.type} ${n.textContent ?? ""} [${[n.left, n.top, n.width, n.height].map(Math.round)}]`);
    },
  });
  if (tasan.length) throw new Error(`Taşma (${width}x${height}): ${tasan.join("; ")}`);
  return new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
}

/* ---------- Dosya ve önbellek ---------- */

export const ozet = (...parca) => {
  const o = createHash("sha256");
  for (const p of parca) o.update(p).update("\0");
  return o.digest("hex").slice(0, 24);
};

export const yaz = (dosya, veri) => {
  mkdirSync(dirname(dosya), { recursive: true });
  writeFileSync(dosya, veri);
};

/** Klasördeki bütün dosyalar, klasöre göre yol olarak. */
export const dosyalar = (klasor) =>
  !existsSync(klasor) ? [] : readdirSync(klasor, { recursive: true })
    .map(String).map((f) => f.replaceAll("\\", "/"))
    .filter((f) => statSync(join(klasor, f)).isFile()).sort();

/** Betiklerin ve kütüphane sürümlerinin özeti; tasarım değişince görseller yeniden üretilir. */
export const betikOzeti = (...ad) =>
  ozet(...["temel.mjs", ...ad].map((f) => readFileSync(yol("scripts/gorsel", f))),
    ...["satori", "@resvg/resvg-js", "@fontsource/ubuntu-sans", "sharp"].map((p) => readFileSync(yol("node_modules", p, "package.json"))));

/** Kaynak özeti değişmeyen işi atlar. */
export function onbellek(ad) {
  const dosya = yol("node_modules/.cache/gorsel", `${ad}.json`);
  let eski = {};
  try { eski = JSON.parse(readFileSync(dosya, "utf8")); } catch {}
  const yeni = {};
  let uretilen = 0;
  return {
    eski,
    async is(anahtar, iz, ciktilar, uret) {
      const hazir = eski[anahtar]?.iz === iz && eski[anahtar].ciktilar.every((c) => existsSync(yol(c)));
      if (hazir) { yeni[anahtar] = eski[anahtar]; return eski[anahtar]; }
      const ek = await uret();
      uretilen++;
      return (yeni[anahtar] = { iz, ciktilar: ek?.ciktilar ?? ciktilar, ...ek });
    },
    /** Listeyi yazar, artık üretilmeyen dosyaları klasörden siler. */
    bitir(klasor) {
      const gecerli = new Set(Object.values(yeni).flatMap((k) => k.ciktilar));
      for (const f of dosyalar(yol(klasor))) if (!gecerli.has(`${klasor}/${f}`)) rmSync(yol(klasor, f));
      yaz(dosya, JSON.stringify(yeni));
      return { uretilen, toplam: Object.keys(yeni).length };
    },
  };
}
export const gorece = (dosya) => relative(KOK, dosya).replaceAll("\\", "/");
