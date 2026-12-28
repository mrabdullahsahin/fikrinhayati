/** Bağlantı paylaşımlarında çıkan 1200x630 görseller: her röportaj ve ana sayfalar. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import sharp from "sharp";
import { ADRES, RENK, betikOzeti, ciz, gorsel, logo, onbellek, ozet, roportajlar, satir, sigdir, sutun, yaz, yazi, yol } from "./temel.mjs";

const EN = 1200, BOY = 630, KENAR = 60, SINIR = 200 * 1024;
const HEDEF = "public/og";
const R = roportajlar();

/** 200 KB'nin altına inene kadar kaliteyi düşürür. */
async function jpg(im) {
  for (let quality = 90; quality >= 40; quality -= 6) {
    const b = await im.clone().jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
    if (b.length < SINIR) return b;
  }
  throw new Error("Görsel 200 KB'nin altına inmedi.");
}

/** Kapağı bütün hâliyle ortalar, kalan yeri kapağın kendi kenar rengiyle doldurur. */
async function kapakOg(dosya) {
  const im = await sharp(dosya).rotate().resize(EN, BOY, { fit: "inside" }).flatten({ background: RENK.beyaz }).png().toBuffer();
  const { data, info } = await sharp(im).raw().toBuffer({ resolveWithObject: true });
  const orta = (a) => a.sort((x, y) => x - y)[a.length >> 1];
  const kenar = [0, 1, 2].map((k) => orta(Array.from({ length: info.height }, (_, y) =>
    [data[y * info.width * info.channels + k], data[(y * info.width + info.width - 1) * info.channels + k]]).flat()));
  const [r, g, b] = kenar;
  return sharp({ create: { width: EN, height: BOY, channels: 3, background: { r, g, b } } }).composite([{ input: im, gravity: "centre" }]);
}

const cerceve = (style, ...c) => sutun({ width: EN, height: BOY, padding: KENAR, justifyContent: "space-between", ...style }, ...c);
const etiket = async () => satir({ background: RENK.sari, padding: "6px 6px", borderRadius: 6, alignSelf: "flex-start" }, await logo(250));

const SAYFA = {
  "ana-sayfa": async () => {
    const en = 262, ara = 16;
    const kapaklar = await Promise.all(R.slice(0, 6).map((r) => gorsel(r.kapak, en, { borderRadius: 6 })));
    return [RENK.sari, satir({ width: EN, height: BOY, padding: KENAR, justifyContent: "space-between", alignItems: "center" },
      sutun({ width: 500, height: "100%", justifyContent: "space-between" },
        await logo(262, { marginLeft: -4 }),
        sutun({}, await sigdir("Projelerin nasıl yapıldığını sahipleri rakamlarıyla anlatıyor", { en: 500, boy: 330, enBuyuk: 60, lineHeight: 1.08 }),
          yazi(`${R.length} proje, ${R.length} röportaj`, 28, { marginTop: 24, fontWeight: 500 }))),
      satir({ flexWrap: "wrap", width: en * 2 + ara, gap: ara }, ...kapaklar))];
  },
  veriler: async () => {
    const sec = R.filter((r) => r.gelir && r.gider).sort((a, b) => (a.gelir + a.gider).length - (b.gelir + b.gider).length).slice(0, 5);
    const kol = [270, 120, 400, 290];
    const dizi = (d, style, agir) => satir({ borderTop: `2px solid ${RENK.metin}`, padding: "14px 0", ...style },
      ...d.map((t, i) => yazi(t, 28, { width: kol[i], fontWeight: i === 0 ? 700 : agir })));
    return [RENK.krem, cerceve({},
      satir({ justifyContent: "space-between", alignItems: "center" }, yazi(`${R.length} projenin verileri yan yana`, 58), await etiket()),
      sutun({}, dizi(["Proje", "Ekip", "Gelir", "Gider"], { borderTop: "0" }, 700),
        ...sec.map((r) => dizi([r.ad, r.ekip, r.gelir, r.gider], {}, 500))))];
  },
  "projeni-anlat": async () => [RENK.sari, satir({ width: EN, height: BOY, padding: KENAR, justifyContent: "space-between" },
    sutun({ width: 560, justifyContent: "space-between" }, await logo(262, { marginLeft: -4 }),
      sutun({}, yazi("Projeni rakamlarıyla anlat", 80, { lineHeight: 1.04 }),
        yazi("Soruları cevapla, rakamlarını ekle, kapağını biz hazırlayalım.", 30, { marginTop: 26, fontWeight: 500, lineHeight: 1.3 }))),
    sutun({ width: 440, background: RENK.beyaz, borderRadius: 8, padding: "14px 32px 40px", justifyContent: "space-between" },
      ...["Ekip", "Süre", "Gider", "Gelir", "İlk müşteri"].map((t) =>
        satir({ borderBottom: `2px solid ${RENK.metin}`, paddingTop: 34, paddingBottom: 10 }, yazi(t, 30)))))],
  hakkimizda: async () => {
    const biz = R.find((r) => r.ad === "Fikrin Hayatı");
    return [RENK.beyaz, satir({ width: EN, height: BOY, padding: KENAR, justifyContent: "space-between", alignItems: "center" },
      sutun({ width: 470, height: "100%", justifyContent: "space-between" }, await etiket(),
        sutun({}, yazi("Hakkımızda", 80), yazi("Fikrin Hayatı, 2017’den beri açık kaynak.", 34, { marginTop: 22, fontWeight: 500, lineHeight: 1.3 }))),
      biz && (await gorsel(biz.kapak, 570, { borderRadius: 8 })))];
  },
  sorular: async () => [RENK.beyaz, cerceve({},
    satir({ justifyContent: "space-between", alignItems: "center" }, yazi("Merak ettiğin sorudan başla", 58), await etiket()),
    sutun({}, ...["Fikir nasıl ortaya çıktı?", "İlk müşteri nasıl geldi?", "En çok nerede zorlandınız?", "Nereden gelir elde ediyorsunuz?", "Baştan başlasanız neyi değiştirirdiniz?"]
      .map((t) => satir({ borderTop: `2px solid ${RENK.metin}`, padding: "19px 0" }, yazi(t, 36)))))],
  genel: async () => [RENK.sari, cerceve({ justifyContent: "center", gap: 52 }, await logo(EN - 2 * KENAR + 20, { marginLeft: -10 }),
    yazi("Projelerin nasıl yapıldığını sahipleri rakamlarıyla anlatıyor", 42, { fontWeight: 500 }))],
};

const betik = betikOzeti("og.mjs");
const depo = onbellek("og");
for (const r of R) {
  if (SAYFA[r.id]) throw new Error(`Röportaj adı sayfa görseliyle çakışıyor: ${r.id}`);
  const c = `${HEDEF}/${r.id}.jpg`;
  await depo.is(r.id, ozet(betik, readFileSync(r.kapak)), [c], async () => yaz(yol(c), await jpg(await kapakOg(r.kapak))));
}
const INCELEME = yol("src/content/incelemeler");
for (const id of existsSync(INCELEME) ? readdirSync(INCELEME) : []) {
  const kapak = yol("public", readFileSync(`${INCELEME}/${id}/index.md`, "utf8").match(/^kapak:\s*"([^"]+)"/m)[1]);
  const c = `${HEDEF}/inceleme-${id}.jpg`;
  await depo.is(`inceleme-${id}`, ozet(betik, readFileSync(kapak)), [c], async () => yaz(yol(c), await jpg(await kapakOg(kapak))));
}
const veri = ozet(betik, JSON.stringify(R), readFileSync(yol("public/images/logo.png")), ...R.map((r) => readFileSync(r.kapak)));
for (const [ad, kur] of Object.entries(SAYFA)) {
  const c = `${HEDEF}/${ad}.jpg`;
  await depo.is(ad, veri, [c], async () => {
    const [zemin, oge] = await kur();
    yaz(yol(c), await jpg(sharp(await ciz(oge, EN, BOY, { zemin, pay: 40 }))));
  });
}
const { uretilen, toplam } = depo.bitir(HEDEF);
console.log(`Paylaşım görselleri (${ADRES}): ${toplam} dosya, ${uretilen} tanesi yeniden üretildi.`);
