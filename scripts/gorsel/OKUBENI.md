# Görsel betikleri

- `npm run olcek`: röportaj görsellerinin 480, 960 ve 1600 px webp ölçekleri (`public/images/olcek`). Sayfalarda `olcekler("/images/posts/…")` ile kullanılır (`src/lib/gorsel.ts`).
- `npm run og`: bağlantı paylaşımında çıkan 1200x630 görseller (`public/og/<id>.jpg` ve sayfalar).
- İkisi de `npm run build` öncesinde kendiliğinden çalışır, yalnızca değişeni üretir. Baştan üretmek için `node_modules/.cache/gorsel` klasörünü sil.
- `npm run paylasim -- <id>`: röportajın sosyal medya seti (`paylasim/<id>`): beş kare, hikâye, yatay görsel ve `metin.txt`.
- `npm run paylasim -- hepsi`: bütün setler, hesap görselleri ve `paylasim/kontak.png`. `-- hesap`: yalnızca profil ve kapaklar.
- Bilgiler `src/data/projeler.json` dosyasından, kapak ve tarih röportajdan gelir. Kapaklar kırpılmaz, üstüne yazı konmaz.
- Alıntı önce `ders`, yoksa `zorluk` alanından seçilir ve röportajdaki tam cümlesiyle basılır. Röportajda geçmiyorsa üretim durur.
- Rakamı, künyesi ya da alıntısı olmayan röportajda o kare üretilmez. Taşan yazı ya da yazı tipinde olmayan harf hata verir.
- Ubuntu Sans’ta ₺ simgesi yok, görsellerde “90 ₺” yerine “90 TL” yazılır.
- Çıktılar depoya girmez, tasarım `og.mjs` ve `paylasim.mjs` içindedir.
