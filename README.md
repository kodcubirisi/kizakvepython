# PyKızak

Köpekli kızak yarışıyla Python öğreten Türkçe 3B oyun. Oyuncu kızağı sürer; yolda ve dağ evlerinde çıkan sorunları gerçek Python kodu yazarak çözer.

## Çalıştırma

- **Bilgisayarda:** `index.html` dosyasına çift tıkla. İnternet gerekmez (yazı tipleri internetten gelir, yoksa sistem yazı tipi kullanılır).
- **GitHub Pages:** dosyaları depoya yükle, *Settings > Pages > Deploy from a branch > main / root* seç.
- Görüntü takılırsa Ayarlar > Görüntü kalitesi > Düşük.

## Düzeyler ve etaplar

| Düzey | Etaplar | Konular |
|---|---|---|
| Acemi | Kars Ovası, Çıldır Gölü, Sarıkamış Ormanı, Palandöken Yamacı | print, değişken, işlem ve metin, if |
| Orta | Norveç Fiyortları, Laponya, İsviçre Alpleri, İzlanda Volkanı | for, elif ve mantık, liste, while |
| İleri | Alaska, Yukon, Baykal, Grönland | def, return, sözlük, metin ve liste |
| Makine öğrenmesi | Svalbard, Himalaya, Kuzey Buz Denizi, Kuzey Kutbu | veri, sınıflandırma, en yakın komşu, model eğitimi |

Her bölüm üç adımlık dersle başlar (örneği çalıştır, boşluğu doldur, kendin yaz). Sonra yarışta: iki yol olayı (kurt, ayı, çığ, tipi, devrilen ağaç, düello), bir ya da iki zorlu geçit, iki dağ evi durağı (toplam dört görev) ve üç rakip.

Kod iki yoldan yazılır: hazır parçaları sürükleyip bırakarak ya da klavyeyle. Parçalar çözümden kendiliğinden üretilir, aralarına yanlışlar da karışır.

Görev türleri: eksik kod, hatalı kod, kodu yaz, satırları sırala, çıktıyı tahmin et. Kodun çıktısı çözümle karşılaştırılır; çoğu görev farklı değerlerle de denenir. Üç ipucundan sonra doğru cevap gösterilir.

## Tuşlar

Yola tıkla: o şeride geç. İleriye tıkla: hızlan. Kızağa tıkla: yavaşla. Oklar aynı işi yapar, boşluk zıplatır. Sürükle: kamerayı çevir. Tekerlek: yakınlaş. Ctrl+Enter: kodu çalıştır.

## Admin

- **Admin modu:** Bölümler penceresinde "Admin girişi", şifre `a1s2d3`. Bütün bölümler açılır, sertifikalar görülür, istenen isme sertifika hazırlanır. Şifre `js/app.js` başındaki `ADMIN_SIFRE` satırında durur; dosyayı açan görebilir.
- **Sertifika:** Bir seviyenin dört bölümünü bitiren "Kızakçı Python Uzmanı" sertifikası alır, ismini kendisi yazar.
- İlerleme her bilgisayarın kendi tarayıcısında saklanır.
- Görev eklemek ya da değiştirmek için `js/tasks.js`; alanların anlamı dosyanın başında yazılı.

## Dosyalar

```
index.html
css/style.css
js/python.js     küçük Python yorumlayıcısı
js/levels.js     zorlu geçitler
js/tasks.js      düzeyler, etaplar, kod görevleri
js/lessons.js    bölüm dersleri ve konu kuralları
js/blocks.js     sürükle bırak kod parçaları
js/scene.js      3B dünya
js/certificate.js sertifika çizimi
js/app.js        yarış, kod paneli, dağ evi, dükkân, ayarlar
js/three.min.js  Three.js r160 (MIT lisansı)
```

Yorumlayıcı Python'un derste kullanılan bölümünü destekler. `import`, `class`, `try` ve `input()` yoktur.
