/**
 * Röportaj görsellerinin webp ölçekleri. Ölçekleri `npm run olcek` üretir (derlemede kendiliğinden
 * çalışır). Ölçek yoksa özgün dosya kullanılır. Yalnızca derleme sırasında, .astro içinde kullanılır.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

type Kayit = { width: number; height: number; olcek: [en: number, yol: string][] };
export type Olcekler = { src: string; srcset: string; width: number | undefined; height: number | undefined };

const liste: Record<string, Kayit> =
  Object.values(import.meta.glob<Record<string, Kayit>>("../data/olcekler.json", { eager: true, import: "default" }))[0] ?? {};

/** yol: "/images/posts/…" */
export function olcekler(yol: string): Olcekler {
  const k = liste[yol];
  if (!k?.olcek.length) return { src: yol, srcset: "", ...(k ? { width: k.width, height: k.height } : boyut(yol)) };
  const orta = k.olcek.find(([en]) => en >= 960) ?? k.olcek[k.olcek.length - 1];
  return {
    src: encodeURI(orta[1]),
    srcset: k.olcek.map(([en, y]) => `${encodeURI(y)} ${en}w`).join(", "),
    width: k.width,
    height: k.height,
  };
}

/** Ölçek listesi yokken genişlik ve yüksekliği dosyanın başlığından okur. */
function boyut(yol: string): Pick<Olcekler, "width" | "height"> {
  const yok = { width: undefined, height: undefined };
  const dosya = join(process.cwd(), "public", yol);
  if (!yol.startsWith("/") || !existsSync(dosya)) return yok;
  const b = readFileSync(dosya);
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b.length < 4 || b.readUInt16BE(0) !== 0xffd8) return yok;
  for (let i = 2; i + 9 < b.length && b[i] === 0xff; i += 2 + b.readUInt16BE(i + 2)) {
    const im = b[i + 1];
    if (im >= 0xc0 && im <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(im)) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
  }
  return yok;
}
