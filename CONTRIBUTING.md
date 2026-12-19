# Katkı rehberi

## Sözlüğe kelime eklemek

1. `kelimeler.txt` dosyasını aç.
2. İlgili bölüme `KELİME|Tanım` biçiminde yeni satırlar ekle. Bir kelimeye birden çok tanım vermek için tanımları `;` ile ayır: `AR|Utanma duygusu;Yüz metrekare`.
   - Kelime büyük harfle ve Türkçe karakterlerle yazılır (`İ`, `Ş`, `Ğ`, `Ü`, `Ö`, `Ç`).
   - Â, Î, Û gibi şapkalı harfler ve Q, W, X kullanılmaz; bu harfleri içeren kelimeler yüklenmez.
   - Tanım kısa olsun (kutuya sığması için yaklaşık 20 karakter). Gazete bulmacası dili makbuldür: "Utanma duygusu", "Bir nota".
   - Tanım cevabın kendisini içermesin.
3. Var olan bir kelimeye yeni tanım ekleyeceksen yeni satır açma, o satırın sonuna `;` ile ekle.
4. Göndermeden önce `node scripts/denetle.mjs` çalıştır. Hata varsa PR'daki otomatik denetim de başarısız olur.
5. 2 ve 3 harfli kelimeler özellikle değerli: bulmacayı sıklaştıran onlardır.

## Kod değişiklikleri

- Proje bilerek tek dosyadır; derleme adımı yoktur.
- Değişikliğini tarayıcıda dene: küçük, orta ve büyük boy, telefon genişliği, açık ve koyu tema.
- Pull request açarken neyi neden değiştirdiğini kısaca yaz; görsel bir değişiklikse ekran görüntüsü ekle.

## Hata bildirmek

Issues bölümünden yeni kayıt aç. Hatalı bir tanım bulduysan kelimeyi ve önerdiğin tanımı yazman yeterli.
