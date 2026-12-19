# Çengel Bulmaca

Eski gazete sayfalarındaki gibi çengel bulmaca, tarayıcıda oynanır. Tanımlar gri kutuların içindedir, oklar cevabın yazılacağı yönü gösterir.

**Canlı:** https://cengelbulmaca.tr *(yakında)*

## Özellikler

- Her açılışta yeniden dizilen bulmacalar; **Günün bulmacası** o gün herkes için aynıdır
- Üç boy: küçük (9 × 10), orta (11 × 13), büyük (13 × 16)
- Kontrol et, harf aç, kelime aç, çözümü göster
- Süre tutma, kaldığın yeri tarayıcıda saklama
- Fiziksel klavye (Ğ Ü Ş İ Ö Ç dahil) ve dokunmatik ekranlar için Türkçe ekran klavyesi
- Açık ve koyu tema
- Sunucu tarafı yok: tek bir `index.html`

## Çalıştırma

Oyun sözlüğü `kelimeler.txt` dosyasından okur, bu yüzden dosyaya çift tıklayarak değil küçük bir sunucuyla açılmalı:

```bash
python3 -m http.server 8080
```

Docker ile:

```bash
docker build -t cengelbulmaca .
docker run -p 8080:80 cengelbulmaca
```

Ardından http://localhost:8080 adresini aç. Dokploy'da Build Type olarak **Dockerfile** seçilerek yayınlanabilir.

## Nasıl çalışır

- **Sözlük:** `kelimeler.txt`, her satırda `KELİME|Tanım` ya da `KELİME|Tanım 1;Tanım 2`. Birden çok tanım varsa bulmacada biri rastgele seçilir.
- **Denetim:** `node scripts/denetle.mjs` sözlüğü biçim, harf, tekrar ve tanım uzunluğu açısından tarar. Aynı denetim her PR'da GitHub Actions ile otomatik çalışır.
- **Dizgi:** `build()` fonksiyonu kelimeleri ızgaraya kesişecek şekilde yerleştirir. Her kelimenin tanım kutusu ilk harfinden hemen öncedir (soldaki ya da üstteki kare). 12 deneme yapılır, en dolu ızgara seçilir.
- **Tohum:** Günün bulmacası tarihten türetilen bir tohumla dizilir, bu yüzden herkeste aynıdır.

## Katkı

Katkılarını bekliyoruz. Ayrıntılar için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bak. En kolay katkı sözlüğe yeni kelime ve tanım eklemek.

## Lisans

[MIT](LICENSE)
