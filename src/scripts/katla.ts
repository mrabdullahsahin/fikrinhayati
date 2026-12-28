const HARF: Record<string, string> = { ı: "i", ş: "s", ğ: "g", ü: "u", ö: "o", ç: "c", â: "a", î: "i", û: "u", "’": "'" };

/** Aramada büyük/küçük harf ve Türkçe karakter farkını ortadan kaldırır. */
export const katla = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/[ışğüöçâîû’]/g, (c) => HARF[c]);
