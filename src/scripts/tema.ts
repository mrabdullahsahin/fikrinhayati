/** Site ve okuma sayfası aynı temayı paylaşır: beyaz, krem, koyu. */
export type Tema = "beyaz" | "krem" | "koyu";
export const ANAHTAR = "fikrinhayati-tema";

export const tema = () => (document.documentElement.dataset.tema as Tema) || "beyaz";

const ACIK = "fikrinhayati-acik-tema";
/** Koyudan dönerken okurun son seçtiği açık zemin. */
export function acikTema(): Tema {
  try { return localStorage.getItem(ACIK) === "krem" ? "krem" : "beyaz"; } catch { return "beyaz"; }
}

export function temaAyarla(t: Tema, sakla = true) {
  document.documentElement.dataset.tema = t;
  if (sakla) try { localStorage.setItem(ANAHTAR, t); if (t !== "koyu") localStorage.setItem(ACIK, t); } catch {}
  dispatchEvent(new CustomEvent("tema", { detail: t }));
}

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  try { if (localStorage.getItem(ANAHTAR)) return; } catch {}
  temaAyarla(e.matches ? "koyu" : "beyaz", false);
});
