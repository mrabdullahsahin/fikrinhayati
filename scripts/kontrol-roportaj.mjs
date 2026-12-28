/**
 * Röportaj dosyalarının değişmediğini denetler.
 *   node scripts/kontrol-roportaj.mjs         parmak izlerini karşılaştırır
 *   node scripts/kontrol-roportaj.mjs --yaz   yeni röportaj eklendiğinde listeyi yeniler
 */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";

const KOK = "src/content/posts", LISTE = "src/data/roportaj-izleri.json";
const simdi = Object.fromEntries(
  readdirSync(KOK, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(`${KOK}/${d.name}/index.md`))
    .map((d) => [d.name, createHash("sha256").update(readFileSync(`${KOK}/${d.name}/index.md`)).digest("hex")])
    .sort(([a], [b]) => (a < b ? -1 : 1)),
);
if (process.argv.includes("--yaz")) {
  writeFileSync(LISTE, JSON.stringify(simdi, null, 2) + "\n");
  console.log(`${Object.keys(simdi).length} röportajın parmak izi yazıldı.`);
} else {
  const eski = JSON.parse(readFileSync(LISTE, "utf8"));
  const bozuk = Object.keys(eski).filter((k) => eski[k] !== simdi[k]);
  if (bozuk.length) { console.error("Değişen röportajlar:\n" + bozuk.join("\n")); process.exit(1); }
  console.log(`${Object.keys(eski).length} röportaj değişmemiş.`);
}
