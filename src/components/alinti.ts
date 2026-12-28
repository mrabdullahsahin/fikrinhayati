import { duzMetin } from "@/lib/roportaj";

export type Parca = { tur: "p" | "li" | "baslik"; metin: string };

const say = (s: string) => (s.match(/\S+/g) || []).length;
const KISALTMA = /(?:^|\s)(?:Dr|Prof|Doç|vb|vs|örn|bkz|\d+)\.$/i;

/** Düz metni cümlelere böler; kelimelere ve noktalamaya dokunmaz. */
function cumleler(s: string) {
  const sonuc: string[] = [];
  for (const p of s.split(/(?<=(?<!\.\.)[.!?][”"’)]*|:\)+)\s+(?=[\p{Lu}“"(])/u)) {
    if (sonuc.length && KISALTMA.test(sonuc.at(-1)!)) sonuc[sonuc.length - 1] += " " + p;
    else sonuc.push(p);
  }
  return sonuc;
}

/**
 * Cevabın başından, cümle sonunda biten bir bölüm. Metin röportajdakinin
 * aynısıdır; görsel ve görsel altı yazıları atlanır, gerisi sırayla gelir.
 */
export function alinti(md: string, hedef = 70): { parcalar: Parca[]; tamami: boolean } {
  const parcalar: Parca[] = [];
  let n = 0;
  // Son cevabın altındaki çizgiden sonrası sitenin kendi notudur, cevap değildir.
  const bloklar = md
    .split(/^---$/m)[0]
    .split(/\n\s*\n/)
    .flatMap((b) => (/^\s*(?:[-*]|\d+\.)\s/.test(b) ? b.split(/\n(?=\s*(?:[-*]|\d+\.)\s)/) : [b]))
    .map((b) => b.trim())
    .filter((b) => b && !/^(?:!\[|<|>|---$)/.test(b));
  for (const [i, b] of bloklar.entries()) {
    const tur = /^#{1,6}\s/.test(b) ? "baslik" : /^(?:[-*]|\d+\.)\s/.test(b) ? "li" : "p";
    const metin = duzMetin(b);
    if (!metin) continue;
    if (n >= hedef * 0.7 || (tur === "baslik" && n >= hedef / 2)) return { parcalar: kapat(parcalar), tamami: false };
    if (tur === "baslik") { parcalar.push({ tur, metin }); continue; }
    let al = "";
    const hepsi = cumleler(metin);
    for (const [j, c] of hepsi.entries()) {
      if (al && n + say(c) > hedef * 1.2) { parcalar.push({ tur, metin: al }); return { parcalar, tamami: false }; }
      al += (al ? " " : "") + c;
      n += say(c);
      if (n >= hedef * 0.8 && (j < hepsi.length - 1 || i < bloklar.length - 1)) { parcalar.push({ tur, metin: al }); return { parcalar, tamami: false }; }
    }
    parcalar.push({ tur, metin: al });
  }
  return { parcalar, tamami: true };
}

/** Sonda altı boş kalan başlığı atar. */
function kapat(p: Parca[]) {
  while (p.at(-1)?.tur === "baslik") p.pop();
  return p;
}
