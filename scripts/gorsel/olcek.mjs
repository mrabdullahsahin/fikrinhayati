/** Röportaj görsellerinin 480, 960 ve 1600 px webp ölçekleri. Özgünden büyük ölçek üretilmez. */
import { readFileSync } from "node:fs";
import sharp from "sharp";
import { betikOzeti, dosyalar, onbellek, ozet, yaz, yol } from "./temel.mjs";

const KAYNAK = "public/images/posts", HEDEF = "public/images/olcek";
const ENLER = [480, 960, 1600];
const betik = betikOzeti("olcek.mjs");
const depo = onbellek("olcek");
const liste = {};

for (const f of dosyalar(yol(KAYNAK)).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const veri = readFileSync(yol(KAYNAK, f));
  const k = await depo.is(f, ozet(betik, veri), [], async () => {
    const m = await sharp(veri).metadata();
    const [width, height] = (m.orientation ?? 1) > 4 ? [m.height, m.width] : [m.width, m.height];
    const enler = ENLER.filter((e) => e <= width);
    // Ara boydaki özgün (1440 px gibi) en büyük ölçek olarak kendi eninde de sunulur.
    if (width < ENLER.at(-1) && width > (enler.at(-1) ?? 0) * 1.1) enler.push(width);
    const olcek = [];
    for (const en of enler) {
      const c = `${HEDEF}/${f}-${en}.webp`; // uzantı adda kalır: a.jpg ile a.png çakışmaz
      yaz(yol(c), await sharp(veri).rotate().resize(en).webp({ quality: 82, smartSubsample: true }).toBuffer());
      olcek.push([en, c.replace(/^public/, "")]);
    }
    return { width, height, olcek, ciktilar: olcek.map(([, c]) => `public${c}`) };
  });
  liste[`/images/posts/${f}`] = { width: k.width, height: k.height, olcek: k.olcek };
}
yaz(yol("src/data/olcekler.json"), JSON.stringify(liste, null, 1) + "\n");
const { uretilen, toplam } = depo.bitir(HEDEF);
console.log(`Ölçekler: ${toplam} görsel, ${uretilen} tanesi yeniden üretildi.`);
