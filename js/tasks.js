/* PyKızak – düzeyler, etaplar ve kod görevleri.
   Görev alanları: t tür (eksik, hata, yaz, sirala, tahmin) · b başlık · s soru · k başlangıç kodu · c çözüm
   h iki ipucu (üçüncüsü otomatik) · e yoldaki olay · p önceden verilen değişkenler (her biri ayrı deneme)
   f oyunun hazır komutları · x sonda çalışan gizli deneme · o seçenekler (ilki doğru)
   Denetim: öğrencinin kodu ile çözümün çıktısı her denemede karşılaştırılır. */
(function (root) {
  'use strict';
  const g = t => (b, s, k, c, h1, h2, o) => Object.assign({ t, b, s, k, c, h: [h1, h2] }, o);
  const eksik = g('eksik'), hata = g('hata'), yaz = g('yaz');
  const sirala = (b, s, c, h1, h2, o) => Object.assign({ t: 'sirala', b, s, c, k: '', h: [h1, h2] }, o);
  const tahmin = (b, s, k, o, h1, h2) => ({ t: 'tahmin', b, s, k, c: k, o, h: [h1, h2] });

  const MOD = [
    { ad: 'Acemi', alt: 'print, değişken, işlem, if', para: 30, sure: 45 },
    { ad: 'Orta', alt: 'for, elif, liste, while', para: 40, sure: 65 },
    { ad: 'İleri', alt: 'def, return, sözlük, metin', para: 55, sure: 85 },
    { ad: 'Makine öğrenmesi', alt: 'veri, eğitim, tahmin, doğruluk', para: 70, sure: 100 },
  ];

  const ETAP = [
    /* ================= ACEMİ ================= */
    {
      mod: 0, ad: 'Kars Ovası', konu: 'Komut ve print', gecit: [0],
      ders: 'Komutun adını yazıp parantez koyarsan çalışır. print() parantez içindekini ekrana yazar; yazılar tırnak içinde olur.', ornek: 'print("Merhaba")\nprint(5)',
      yol: [
        hata('Kurtlar yolu kesti', 'Köpekler birlikte havlarsa kurtlar kaçar. Kod çalışıyor gibi ama havlama yok. Düzelt.', 'havla\nhavla\n', 'havla()\nhavla()', 'Bir komut parantez olmadan çalışmaz.', 'İki satırın da sonuna () koy.', { e: 'kurt', f: ['havla'] }),
        yaz('Yola ağaç devrildi', 'Takıma güç ver: ekrana tam olarak Asılın çocuklar yazdır, sonra it() komutunu çalıştır.', '', 'print("Asılın çocuklar")\nit()', 'Yazıyı tırnak içine almayı unutma.', 'İlk satır print("Asılın çocuklar"), ikinci satır it()', { e: 'agac', f: ['it'] }),
      ],
      durak: [[
        eksik('Çay siparişi', 'Garson siparişi ekranda görmek istiyor. Boşluğu doldur, ekrana Bir çay lütfen yazsın.', '___("Bir çay lütfen")\n', 'print("Bir çay lütfen")', 'Ekrana yazı yazdıran komut hangisiydi?', 'Beş harfli bir komut: p ile başlar, t ile biter.'),
        hata('Bozuk tabela', 'Kafenin tabelası hata veriyor. Tek bir işaret eksik.', 'print("Dağ Evi Kafe)\n', 'print("Dağ Evi Kafe")', 'Açılan her tırnak kapanmalı.', 'Kafe sözcüğünden hemen sonra " koy.'),
      ], [
        tahmin('Sobanın sorusu', 'Bu kod ekrana ne yazar?', 'print("2 + 3")', ['2 + 3', '5', '23', 'Hata verir'], 'Tırnak içindekiler hesaplanmaz.', 'Python metni olduğu gibi yazar.'),
        sirala('Yola çıkış planı', 'Satırları doğru sıraya koy: önce günaydın, sonra hazır mısınız, en son haydi.', 'print("Günaydın")\nprint("Hazır mısınız?")\nprint("Haydi!")', 'Python yukarıdan aşağıya okur.', 'En üstte Günaydın olmalı.'),
      ]],
    },
    {
      mod: 0, ad: 'Çıldır Gölü', konu: 'Değişken', gecit: [1],
      ders: 'Değişken, üstünde adı yazan bir kutudur. = işareti sağdaki değeri soldaki kutuya koyar.', ornek: 'kopek = "Boncuk"\nyas = 4\nprint(kopek, yas)',
      yol: [
        eksik('Göl çatırdıyor', 'Kızağı hafifletmek için atılacak yükü bir değişkene koy. 12 kilo atmalısın.', 'yuk = ___\nat(yuk)\n', 'yuk = 12\nat(yuk)', 'yuk kutusunun içine bir sayı koymalısın.', 'Boşluğa 12 yaz, tırnak kullanma.', { e: 'cig', f: ['at'] }),
        hata('Kurt sürüsü', 'Fenerin parlaklığı 10 olmalı ama değişken ters yazılmış.', '10 = parlaklik\nfener(parlaklik)\n', 'parlaklik = 10\nfener(parlaklik)', '= işaretinin solunda her zaman değişken adı olur.', 'İlk satırın iki yanını yer değiştir.', { e: 'kurt', f: ['fener'] }),
      ],
      durak: [[
        yaz('Kahve defteri', 'icecek adında bir değişken oluştur, içine "kahve" koy ve değişkeni yazdır.', '', 'icecek = "kahve"\nprint(icecek)', 'İlk satırda değişkene değer ver.', 'Yazdırırken değişken adını tırnaksız yaz: print(icecek)', { x: 'print(icecek)' }),
        tahmin('Değişen değer', 'Ekrana hangi sayı yazılır?', 'odun = 3\nodun = 8\nprint(odun)', ['8', '3', '11', 'odun'], 'Bir kutuya yeni değer koyunca eskisi silinir.', 'print çalıştığında kutuda en son konan değer var.'),
      ], [
        hata('Yanlış isim', 'Kod "tanımıyorum" hatası veriyor. Değişkenin adını iyi incele.', 'mesafe = 40\nprint(mesefe)\n', 'mesafe = 40\nprint(mesafe)', 'Python tek harf farkı bile kabul etmez.', 'İkinci satırdaki isim ile ilk satırdaki aynı olmalı.'),
        eksik('Köpek sayısı', 'Ekrana Köpek sayısı: 4 yazdır.', 'sayi = 4\nprint("Köpek sayısı:", ___)\n', 'sayi = 4\nprint("Köpek sayısı:", sayi)', 'print içinde virgülle değişken de yazdırabilirsin.', 'Boşluğa değişkenin adını yaz.', { n: [['Name', '']] }),
      ]],
    },
    {
      mod: 0, ad: 'Sarıkamış Ormanı', konu: 'İşlemler ve metin', gecit: [2],
      ders: 'Python + - * / ile hesap yapar. // tam bölme, % kalan demektir. Metin ile sayıyı birleştirmek için f"..." kullanılır.', ornek: 'kutu = 3\nkilo = kutu * 5\nprint(f"Yük {kilo} kg")',
      yol: [
        yaz('Ayı uyandı!', 'Ayıya yem bırakıp uzaklaş: 4 balık ve 3 balığı topla, sonucu birak() komutuna ver.', 'toplam = 0\n', 'toplam = 4 + 3\nbirak(toplam)', 'Toplamı toplam değişkenine koy.', 'toplam = 4 + 3 yaz, altına birak(toplam) ekle.', { e: 'ayi', f: ['birak'] }),
        hata('Tipi başladı', 'Çadır direkleri için her köpeğe 2 metre ip lazım. Python sayı ile metni karıştırmış.', 'ip = "2" * 4\nger(ip)\n', 'ip = 2 * 4\nger(ip)', '"2" bir metin, 2 ise bir sayıdır.', 'Tırnakları kaldır.', { e: 'firtina', f: ['ger'] }),
      ],
      durak: [[
        eksik('Hesap lütfen', 'Üç salep içildi, tanesi 20 lira. Toplamı hesapla.', 'adet = 3\nfiyat = 20\ntoplam = adet ___ fiyat\nprint(toplam)\n', 'adet = 3\nfiyat = 20\ntoplam = adet * fiyat\nprint(toplam)', '3 tane 20 kaç eder? Hangi işlemi yaptın?', 'Python\'da çarpma işareti yıldızdır.'),
        tahmin('Kalan mama', '14 mama 4 köpeğe eşit dağıtılıyor. Kod ne yazar?', 'print(14 // 4, 14 % 4)', ['3 2', '3.5 2', '2 3', '4 2'], '// kaçar tane düştüğünü, % kaç tane arttığını verir.', '4 × 3 = 12, geriye 2 kalır.'),
      ], [
        yaz('Mesafe raporu', 'gun ve km değişkenleri hazır. Ekrana şu biçimde yazdır: 3 günde 90 km', '', 'print(f"{gun} günde {km} km")', 'f"..." içinde değişkeni süslü paranteze koyarsın.', 'print(f"{gun} günde ... km") yaz, noktalı yeri tamamla.', { p: ['gun = 3\nkm = 90', 'gun = 5\nkm = 140'] }),
        hata('Ortalama hız', 'Ortalama için önce toplayıp sonra bölmek gerekir. Sonuç 20.0 olmalı.', 'ort = 10 + 20 + 30 / 3\nprint(ort)\n', 'ort = (10 + 20 + 30) / 3\nprint(ort)', 'Python önce bölmeyi yapar.', 'Toplanacak sayıları paranteze al.'),
      ]],
    },
    {
      mod: 0, ad: 'Palandöken Yamacı', konu: 'if ile karar', gecit: [3],
      ders: 'if koşulu doğruysa altındaki satırlar çalışır, değilse else kısmı çalışır. Eşit mi diye sormak için == kullanılır.', ornek: 'if sicaklik < 0:\n    print("Buz var")\nelse:\n    print("Yol açık")',
      yol: [
        eksik('Çığ tehlikesi', 'Ses 70 desibelden büyükse dur, değilse git.', 'if ses ___ 70:\n    dur()\nelse:\n    git()\n', 'if ses > 70:\n    dur()\nelse:\n    git()', 'Büyüktür işareti hangisi?', 'Sivri ucu küçük olana bakar: >', { e: 'cig', p: ['ses = 90', 'ses = 40', 'ses = 70'], f: ['dur', 'git'] }),
        hata('Rakiple yan yana', 'Rakibin yol istiyor. taraf "sol" ise saga_cek() çalışmalı. Karşılaştırmada hata var.', 'if taraf = "sol":\n    saga_cek()\nelse:\n    sola_cek()\n', 'if taraf == "sol":\n    saga_cek()\nelse:\n    sola_cek()', '= değer verir, eşit mi diye sormaz.', 'İki eşittir kullan.', { e: 'duello', p: ['taraf = "sol"', 'taraf = "sag"'], f: ['saga_cek', 'sola_cek'] }),
      ],
      durak: [[
        yaz('Çay mı ayran mı', 'sicaklik 5\'ten küçükse çay, değilse ayran yazdır.', '', 'if sicaklik < 5:\n    print("çay")\nelse:\n    print("ayran")', 'if satırının sonunda iki nokta olmalı.', 'if sicaklik < 5: altına 4 boşluk içeriden print("çay") yaz.', { p: ['sicaklik = -8', 'sicaklik = 12', 'sicaklik = 5'] }),
        sirala('Soba nöbeti', 'Odun 3\'ten azsa odun getir, sonra her durumda sobayı yak. Satırları sırala.', 'if odun < 3:\n    print("Odun getir")\nprint("Sobayı yak")', 'İçeriden başlayan satır if satırına bağlıdır.', 'Odun getir satırı if\'in hemen altında olmalı.', { p: ['odun = 1', 'odun = 6'] }),
      ], [
        tahmin('Hangisi çalışır?', 'Ekrana ne yazılır?', 'enerji = 20\nif enerji >= 20:\n    print("Koş")\nelse:\n    print("Dinlen")', ['Koş', 'Dinlen', 'Koş Dinlen', 'Hiçbir şey'], '>= büyük ya da eşit demektir.', '20, 20\'ye eşit olduğu için koşul doğrudur.'),
        hata('Kayık satır', 'İki print de if\'in içinde olmalı ama Python boşluklara kızıyor.', 'if kar > 30:\n    print("Zincir tak")\n  print("Yavaşla")\n', 'if kar > 30:\n    print("Zincir tak")\n    print("Yavaşla")', 'Aynı bloktaki satırlar aynı hizadan başlar.', 'Son satırın başında 4 boşluk olmalı.', { p: ['kar = 50', 'kar = 10'] }),
      ]],
    },
    /* ================= ORTA ================= */
    {
      mod: 1, ad: 'Norveç Fiyortları', konu: 'for döngüsü', gecit: [4, 5],
      ders: 'for döngüsü altındaki satırları tekrarlar. range(4) sırayla 0, 1, 2, 3 verir; range(1, 5) ise 1, 2, 3, 4.', ornek: 'for i in range(1, 4):\n    print(i, "adım")',
      yol: [
        yaz('Fiyort kurtları', 'Kurtlar ancak 5 kez havlarsan kaçıyor. Tek tek yazma, döngü kullan.', '', 'for i in range(5):\n    havla()', 'range() içine kaç kez döneceğini yaz.', 'for i in range(5): altına 4 boşluk içeriden havla()', { e: 'kurt', f: ['havla'], n: [['For', 'Burada for döngüsü kullanmalısın.']] }),
        hata('Devrilen çam', 'Dalları 1\'den 6\'ya kadar numarayla kesmelisin ama 6. dal kesilmiyor.', 'for dal in range(1, 6):\n    kes(dal)\n', 'for dal in range(1, 7):\n    kes(dal)', 'range son sayıyı dahil etmez.', '6\'yı da görmek için sınır 7 olmalı.', { e: 'agac', f: ['kes'] }),
      ],
      durak: [[
        eksik('Bardakları say', 'Garson 1\'den 4\'e kadar bardakları sayıyor.', 'for bardak in range(1, ___):\n    print("Bardak", bardak)\n', 'for bardak in range(1, 5):\n    print("Bardak", bardak)', 'range(1, 4) yazarsan 3\'te durur.', 'Son sayının bir fazlasını yaz.'),
        hata('Toplam kaybı', 'Üç günde yapılan yolu topluyoruz: 1 + 2 + 3 = 6 çıkmalı ama 3 çıkıyor.', 'toplam = 0\nfor gun in range(1, 4):\n    toplam = gun\nprint(toplam)\n', 'toplam = 0\nfor gun in range(1, 4):\n    toplam = toplam + gun\nprint(toplam)', 'Her turda eski toplam siliniyor.', 'toplam += gun yaz.'),
      ], [
        tahmin('Yıldız sayısı', 'Bu kod kaç satır yazar?', 'for i in range(3):\n    print("yıldız")', ['yıldız\nyıldız\nyıldız', 'yıldız\nyıldız', 'yıldız\nyıldız\nyıldız\nyıldız', '0 1 2'], 'range(3) üç kez döner.', '0, 1 ve 2 için birer kez yazar.'),
        yaz('Kar merdiveni', 'Döngüyle şu üç satırı yazdır: *, **, ***', '', 'for i in range(1, 4):\n    print("*" * i)', 'Metni sayıyla çarparsan tekrarlanır: "*" * 2', 'for i in range(1, 4): altında print("*" * i)', { n: [['For', 'Bunu for döngüsüyle yapmalısın.']] }),
      ]],
    },
    {
      mod: 1, ad: 'Laponya', konu: 'elif ve mantık', gecit: [8, 9],
      ders: 'elif ile ikiden fazla seçenek yazılır. and iki koşulun ikisi de, or en az biri doğruysa True olur.', ornek: 'if hava == "tipi" and enerji < 30:\n    print("Kamp kur")\nelif hava == "tipi":\n    print("Yavaş git")\nelse:\n    print("Devam")',
      yol: [
        eksik('Kutup tipisi', 'Rüzgâr 60\'tan büyük ve görüş 20\'den küçükse siper al, yoksa yavaş git.', 'if ruzgar > 60 ___ gorus < 20:\n    siper()\nelse:\n    yavas()\n', 'if ruzgar > 60 and gorus < 20:\n    siper()\nelse:\n    yavas()', 'İki koşul aynı anda doğru olmalı.', 'İngilizcede "ve" demek: and', { e: 'firtina', p: ['ruzgar = 80\ngorus = 10', 'ruzgar = 80\ngorus = 50', 'ruzgar = 30\ngorus = 10'], f: ['siper', 'yavas'] }),
        yaz('Boz ayı', 'uzaklik 10\'dan küçükse don(), 30\'dan küçükse geri_cekil(), değilse gec() çalışsın.', '', 'if uzaklik < 10:\n    don()\nelif uzaklik < 30:\n    geri_cekil()\nelse:\n    gec()', 'Üç seçenek: if, elif, else.', 'Önce en küçük sınırı (10) kontrol et.', { e: 'ayi', p: ['uzaklik = 5', 'uzaklik = 20', 'uzaklik = 60', 'uzaklik = 10'], f: ['don', 'geri_cekil', 'gec'] }),
      ],
      durak: [[
        hata('Termometre', 'derece -20 iken "çok soğuk" yazmalı ama hep "soğuk" yazıyor. Koşulların sırasını düzelt.', 'if derece < 0:\n    print("soğuk")\nelif derece < -15:\n    print("çok soğuk")\nelse:\n    print("ılık")\n', 'if derece < -15:\n    print("çok soğuk")\nelif derece < 0:\n    print("soğuk")\nelse:\n    print("ılık")', 'Python ilk doğru koşulda durur.', 'Dar koşulu (-15) en üste al.', { p: ['derece = -20', 'derece = -5', 'derece = 8'] }),
        tahmin('ve mi veya mı', 'Ekrana ne yazılır?', 'cay = True\nkahve = False\nprint(cay and kahve, cay or kahve)', ['False True', 'True False', 'True True', 'False False'], 'and için ikisi de True olmalı.', 'or için biri True ise yeter.'),
      ], [
        yaz('Çift numaralı kızaklar', '1\'den 6\'ya kadar yalnızca çift sayıları yazdır.', 'for no in range(1, 7):\n    print(no)\n', 'for no in range(1, 7):\n    if no % 2 == 0:\n        print(no)', 'Çift sayının 2\'ye bölümünden kalan 0\'dır.', 'Döngünün içine if no % 2 == 0: ekle.', { n: [['If', 'Çift olup olmadığını if ile sormalısın.']] }),
        eksik('Yolcu bileti', '6 yaşından küçük ya da 65 yaşından büyük olana ücretsiz yaz.', 'if yas < 6 ___ yas > 65:\n    print("ücretsiz")\nelse:\n    print("bilet al")\n', 'if yas < 6 or yas > 65:\n    print("ücretsiz")\nelse:\n    print("bilet al")', 'Biri aynı anda hem 6\'dan küçük hem 65\'ten büyük olamaz.', 'İngilizcede "veya" demek: or', { p: ['yas = 4', 'yas = 70', 'yas = 30'] }),
      ]],
    },
    {
      mod: 1, ad: 'İsviçre Alpleri', konu: 'Listeler', gecit: [6, 7],
      ders: 'Liste, değerleri sırayla tutar. Sıra 0\'dan başlar. append ekler, remove siler, len uzunluğu verir.', ornek: 'canta = ["ip", "fener"]\ncanta.append("ekmek")\nprint(canta[0], len(canta))',
      yol: [
        yaz('Alp kurtları', 'mamalar listesindeki her mamayı firlat() ile kurtlara at.', '', 'for m in mamalar:\n    firlat(m)', 'Listenin elemanlarını for ile tek tek alabilirsin.', 'for m in mamalar: altında firlat(m)', { e: 'kurt', p: ['mamalar = ["et", "balık", "kemik"]', 'mamalar = ["sucuk", "peynir"]'], f: ['firlat'] }),
        hata('Çığ geliyor', 'Listedeki ilk güvenli noktaya git. Kod ikinciye gidiyor.', 'noktalar = ["mağara", "köprü", "kulübe"]\nsigin(noktalar[1])\n', 'noktalar = ["mağara", "köprü", "kulübe"]\nsigin(noktalar[0])', 'Listede saymaya kaçtan başlanır?', 'İlk elemanın sırası 0\'dır.', { e: 'cig', f: ['sigin'] }),
      ],
      durak: [[
        eksik('Sıcak çikolata sırası', 'Listeye en sona "Deniz" ekle.', 'sira = ["Ayla", "Bora"]\nsira.___("Deniz")\nprint(sira)\n', 'sira = ["Ayla", "Bora"]\nsira.append("Deniz")\nprint(sira)', 'Listenin sonuna ekleyen komut a ile başlar.', 'append'),
        yaz('En hızlı tur', 'sureler listesindeki en küçük süreyi ve kaç tur olduğunu aynı satırda yazdır.', '', 'print(min(sureler), len(sureler))', 'En küçük için min(), uzunluk için len() var.', 'print(min(sureler), ...) yaz, ikinci kısmı tamamla.', { p: ['sureler = [48, 41, 55]', 'sureler = [30, 62, 29, 33]'] }),
      ], [
        sirala('Çanta hazırlığı', 'Boş çantaya önce ip, sonra fener ekle ve çantayı yazdır.', 'canta = []\ncanta.append("ip")\ncanta.append("fener")\nprint(canta)', 'Olmayan listeye bir şey eklenemez.', 'canta = [] en üstte olmalı.'),
        hata('Yorgun köpekler', 'enerji değeri 50 ve üstü olanları say. Kod hepsini sayıyor.', 'sayac = 0\nfor e in enerjiler:\n    sayac += 1\nprint(sayac)\n', 'sayac = 0\nfor e in enerjiler:\n    if e >= 50:\n        sayac += 1\nprint(sayac)', 'Saymadan önce bir koşul sormalısın.', 'if e >= 50: ekle ve sayac += 1 satırını onun içine al.', { p: ['enerjiler = [80, 30, 50, 10]', 'enerjiler = [20, 90]'] }),
      ]],
    },
    {
      mod: 1, ad: 'İzlanda Volkanı', konu: 'while döngüsü', gecit: [10, 11],
      ders: 'while, koşul doğru olduğu sürece döner. İçeride koşulu değiştiren bir satır olmazsa döngü hiç bitmez. break döngüden çıkarır.', ornek: 'kar = 3\nwhile kar > 0:\n    print("Kürekle")\n    kar -= 1',
      yol: [
        hata('Volkan külü', 'Kül bitene kadar temizle. Döngü hiç bitmiyor!', 'while kul > 0:\n    temizle()\n', 'while kul > 0:\n    temizle()\n    kul -= 1', 'kul değişkeni hiç azalmıyor.', 'Döngünün sonuna kul -= 1 ekle.', { e: 'firtina', p: ['kul = 4', 'kul = 2'], f: ['temizle'] }),
        yaz('Aç ayı', 'Açlık 0 olana kadar balik_ver() çalıştır. Her balık açlığı 10 azaltır.', '', 'while aclik > 0:\n    balik_ver()\n    aclik -= 10', 'Kaç balık gerektiğini bilmiyorsun: while kullan.', 'while aclik > 0: içinde balik_ver() ve aclik -= 10', { e: 'ayi', p: ['aclik = 30', 'aclik = 50', 'aclik = 0'], f: ['balik_ver'] }),
      ],
      durak: [[
        eksik('Çay soğuyor', 'Çay 60 derecenin üstündeyken üfle. Her üfleme 5 derece düşürür.', 'while cay ___ 60:\n    print("Üfle", cay)\n    cay -= 5\nprint("İçilir")\n', 'while cay > 60:\n    print("Üfle", cay)\n    cay -= 5\nprint("İçilir")', 'Hangi durumda üflemeye devam ediyoruz?', '60\'tan büyükken: >', { p: ['cay = 75', 'cay = 60'] }),
        tahmin('Geri sayım', 'Ekrana ne yazılır?', 'n = 3\nwhile n > 0:\n    n -= 1\n    print(n)', ['2\n1\n0', '3\n2\n1', '3\n2\n1\n0', '2\n1'], 'Önce azaltılıyor, sonra yazdırılıyor.', 'İlk yazılan sayı 2 olur.'),
      ], [
        yaz('Kumbara', 'Her gün 7 lira biriktir. Para hedefe ulaşınca kaç gün geçtiğini yazdır.', 'para = 0\ngun = 0\n', 'para = 0\ngun = 0\nwhile para < hedef:\n    para += 7\n    gun += 1\nprint(gun)', 'Para hedeften küçükken devam et.', 'while para < hedef: içinde hem para += 7 hem gun += 1 olmalı.', { p: ['hedef = 30', 'hedef = 70'] }),
        hata('Kayıp eldiven', 'Eldiven bulununca aramayı bırak. Kod sona kadar arıyor.', 'for yer in yerler:\n    print("Bak:", yer)\n    if yer == "soba":\n        print("Buldum")\n', 'for yer in yerler:\n    print("Bak:", yer)\n    if yer == "soba":\n        print("Buldum")\n        break', 'Döngüden hemen çıkaran bir sözcük var.', 'print("Buldum") altına aynı hizada break yaz.', { p: ['yerler = ["masa", "soba", "kapı"]', 'yerler = ["soba", "raf"]'] }),
      ]],
    },
    /* ================= İLERİ ================= */
    {
      mod: 2, ad: 'Alaska, Nome Yolu', konu: 'Fonksiyon yazmak', gecit: [12],
      ders: 'def ile kendi komutunu yaparsın. İçindeki satırlar, fonksiyon çağrılınca çalışır.', ornek: 'def mola():\n    print("Dur")\n    print("Su iç")\n\nmola()\nmola()',
      yol: [
        yaz('Kurt alarmı', 'alarm adında bir fonksiyon yaz: önce havla(), sonra fener() çalışsın. Sonra alarm() komutunu 2 kez çağır.', '', 'def alarm():\n    havla()\n    fener()\n\nalarm()\nalarm()', 'def alarm(): ile başla, iki satırı içeri yaz.', 'Fonksiyonu yazdıktan sonra en soldan alarm() diye iki kez çağır.', { e: 'kurt', f: ['havla', 'fener'], n: [['Def', 'def ile fonksiyon yazmalısın.']] }),
        hata('Buz fırtınası', 'Fonksiyon doğru ama çadır kurulmuyor. Eksik olan ne?', 'def cadir_kur():\n    ip_ger()\n    kazik_cak()\n\ncadir_kur\n', 'def cadir_kur():\n    ip_ger()\n    kazik_cak()\n\ncadir_kur()', 'Fonksiyonu çağırmak için ne gerekir?', 'Son satıra () ekle.', { e: 'firtina', f: ['ip_ger', 'kazik_cak'] }),
      ],
      durak: [[
        eksik('Selam veren kafe', 'Boşluğu doldur; selam() iki kez çağrıldığında iki kez yazsın.', '___ selam():\n    print("Hoş geldin")\n\nselam()\nselam()\n', 'def selam():\n    print("Hoş geldin")\n\nselam()\nselam()', 'Fonksiyon tanımlayan sözcük üç harfli.', 'def'),
        tahmin('Hangi sırayla?', 'Ekrana ne yazılır?', 'def cay():\n    print("çay")\n\nprint("kahve")\ncay()', ['kahve\nçay', 'çay\nkahve', 'çay\nkahve\nçay', 'kahve'], 'Tanımlamak çalıştırmak değildir.', 'Fonksiyon ancak en son satırda çağrılıyor.'),
      ], [
        yaz('Süslü çerçeve', 'cizgi adında bir fonksiyon yaz, 10 tane = yazdırsın. Önce cizgi(), sonra NOME, sonra yine cizgi() yazdır.', '', 'def cizgi():\n    print("=" * 10)\n\ncizgi()\nprint("NOME")\ncizgi()', '"=" * 10 on tane eşittir üretir.', 'Fonksiyonu yaz; sonra cizgi(), print("NOME"), cizgi()', { n: [['Def', 'def ile fonksiyon yazmalısın.']], x: 'cizgi()' }),
        sirala('Fonksiyon bulmacası', 'Satırları sırala: fonksiyon iki satır yazsın ve bir kez çağrılsın.', 'def rapor():\n    print("Kar: 40 cm")\n    print("Yol: açık")\nrapor()', 'Önce tanım, sonra çağrı gelir.', 'Kar satırı Yol satırından önce olmalı.'),
      ]],
    },
    {
      mod: 2, ad: 'Yukon Nehri', konu: 'Parametre ve return', gecit: [13],
      ders: 'Parametre fonksiyona dışarıdan değer verir. return ise fonksiyonun cevabını geri gönderir.', ornek: 'def alan(en, boy):\n    return en * boy\n\nprint(alan(3, 4))',
      yol: [
        hata('Nehir ayısı', 'Fonksiyon gereken balığı hesaplıyor ama cevabı geri vermiyor.', 'def balik(kilo):\n    sonuc = kilo // 50\n\nbirak(balik(agirlik))\n', 'def balik(kilo):\n    sonuc = kilo // 50\n    return sonuc\n\nbirak(balik(agirlik))', 'Cevabı geri veren sözcük eksik.', 'Fonksiyonun sonuna return sonuc yaz.', { e: 'ayi', p: ['agirlik = 300', 'agirlik = 170'], f: ['birak'] }),
        yaz('Rakip hız düellosu', 'hiz(yol, sure) fonksiyonu yaz: yol / sure döndürsün.', '', 'def hiz(yol, sure):\n    return yol / sure', 'İki parametreyi virgülle ayır.', 'def hiz(yol, sure): altında return yol / sure', { e: 'duello', x: 'print(hiz(100, 4), hiz(90, 2))' }),
      ],
      durak: [[
        eksik('Bahşiş hesabı', 'Fonksiyon hesaba 5 lira ekleyip döndürsün.', 'def bahsisli(hesap):\n    ___ hesap + 5\n\nprint(bahsisli(40))\n', 'def bahsisli(hesap):\n    return hesap + 5\n\nprint(bahsisli(40))', 'print değil, geri döndür.', 'return', { x: 'print(bahsisli(10))' }),
        yaz('Fahrenhayt', 'Alaska\'da termometreler Fahrenhayt. cevir(f) fonksiyonu (f - 32) * 5 / 9 sonucunu round ile yuvarlayıp döndürsün.', '', 'def cevir(f):\n    return round((f - 32) * 5 / 9)', 'round(...) en yakın tam sayıya yuvarlar.', 'return round((f - 32) * 5 / 9)', { x: 'print(cevir(32), cevir(5), cevir(-20))' }),
      ], [
        hata('Kim daha hızlı?', 'buyuk(a, b) büyük olanı döndürmeli, ama eşitse ya da b büyükse None geliyor.', 'def buyuk(a, b):\n    if a > b:\n        return a\n', 'def buyuk(a, b):\n    if a > b:\n        return a\n    return b', 'if doğru değilse hiçbir şey dönmüyor.', 'En sona, if\'in dışına return b ekle.', { x: 'print(buyuk(3, 9), buyuk(7, 2), buyuk(4, 4))' }),
        tahmin('İç içe çağrı', 'Ekrana ne yazılır?', 'def ikiyle(x):\n    return x * 2\n\nprint(ikiyle(ikiyle(3)))', ['12', '6', '9', '33'], 'Önce içteki çağrı hesaplanır.', 'İçteki 6 döndürür, sonra ikiyle(6) çalışır.'),
      ]],
    },
    {
      mod: 2, ad: 'Sibirya, Baykal', konu: 'Sözlük', gecit: [14],
      ders: 'Sözlük, her değere bir ad (anahtar) verir. Süslü parantezle yazılır; items() anahtar ve değeri birlikte verir.', ornek: 'yas = {"Boncuk": 4, "Duman": 2}\nprint(yas["Boncuk"])\nfor ad, y in yas.items():\n    print(ad, y)',
      yol: [
        eksik('Bozkır kurtları', 'Boncuk\'un cesaret puanını sözlükten al.', 'cesaret = {"Boncuk": 9, "Pamuk": 5}\none_gec(cesaret[___])\n', 'cesaret = {"Boncuk": 9, "Pamuk": 5}\none_gec(cesaret["Boncuk"])', 'Anahtar bir metin, tırnak ister.', 'Boşluğa "Boncuk" yaz.', { e: 'kurt', f: ['one_gec'] }),
        yaz('Baykal tipisi', 'odunlar sözlüğündeki her yerden toplam kaç odun var? Toplamı ates_yak() komutuna ver.', '', 'toplam = 0\nfor yer, adet in odunlar.items():\n    toplam += adet\nates_yak(toplam)', 'items() ile her yer ve adedi gezebilirsin.', 'for yer, adet in odunlar.items(): içinde toplam += adet', { e: 'ates', p: ['odunlar = {"depo": 6, "kızak": 3}', 'odunlar = {"depo": 2, "orman": 5, "kamp": 4}'], f: ['ates_yak'] }),
      ],
      durak: [[
        hata('Menü fiyatı', 'Menüde olmayan bir içecek sorulunca kod çöküyor. Yoksa "yok" yazmalı.', 'menu = {"çay": 10, "kahve": 15}\nprint(menu[istek])\n', 'menu = {"çay": 10, "kahve": 15}\nif istek in menu:\n    print(menu[istek])\nelse:\n    print("yok")', 'Önce sözlükte var mı diye sor: in', 'if istek in menu: ... else: print("yok")', { p: ['istek = "kahve"', 'istek = "limonata"'] }),
        yaz('Yeni ürün', 'menu sözlüğüne "salep" anahtarıyla 20 değerini ekle, sonra kaç ürün olduğunu yazdır.', '', 'menu["salep"] = 20\nprint(len(menu))', 'Köşeli parantezle yeni anahtar ekleyebilirsin.', 'menu["salep"] = 20 yaz, sonra len(menu) yazdır.', { p: ['menu = {"çay": 10, "kahve": 15}'], x: 'print(menu["salep"])' }),
      ], [
        yaz('En tüylü köpek', 'tuy sözlüğündeki en büyük değere sahip köpeğin adını yazdır.', 'en_cok = -1\nisim = ""\n', 'en_cok = -1\nisim = ""\nfor ad, t in tuy.items():\n    if t > en_cok:\n        en_cok = t\n        isim = ad\nprint(isim)', 'Her köpeğe bak; rekor kırılırsa adını sakla.', 'if t > en_cok: içinde hem en_cok hem isim değişmeli.', { p: ['tuy = {"Boncuk": 5, "Pamuk": 9, "Duman": 7}', 'tuy = {"Karabaş": 8, "Pamuk": 3}'] }),
        tahmin('Sayaç', 'Ekrana ne yazılır?', 'd = {"a": 1}\nd["a"] += 4\nd["b"] = 2\nprint(d["a"], len(d))', ['5 2', '4 2', '5 3', '1 2'], 'd["a"] önce 1, sonra 4 artıyor.', 'Sözlükte iki anahtar var: a ve b.'),
      ]],
    },
    {
      mod: 2, ad: 'Grönland Buzulu', konu: 'Metin ve liste ustalığı', gecit: [15],
      ders: 'Liste üreteci tek satırda yeni liste yapar. split metni böler, join birleştirir, [::-1] ters çevirir.', ornek: 'sayi = [1, 2, 3]\nprint([s * 2 for s in sayi])\nprint("a-b".split("-"))',
      yol: [
        yaz('Şifreli telsiz', 'Telsizden gelen mesaj tersten. Düzeltip gonder() komutuna ver.', '', 'gonder(mesaj[::-1])', 'Dilimlemede adım -1 olursa metin ters döner.', 'mesaj[::-1]', { e: 'firtina', p: ['mesaj = "MIDRAY"', 'mesaj = "RUD"'], f: ['gonder'] }),
        hata('Buzul çatlakları', 'Derinliği 5\'ten fazla olan çatlakların listesi lazım. Koşul ters.', 'derin = [c for c in catlaklar if c < 5]\nisaretle(derin)\n', 'derin = [c for c in catlaklar if c > 5]\nisaretle(derin)', 'Şu an sığ olanları seçiyor.', '< yerine > yaz.', { e: 'cig', p: ['catlaklar = [2, 8, 5, 11]', 'catlaklar = [9, 1]'], f: ['isaretle'] }),
      ],
      durak: [[
        eksik('Rota metni', 'Rotayı tirelerden bölüp durak sayısını yazdır.', 'duraklar = rota.___("-")\nprint(len(duraklar))\n', 'duraklar = rota.split("-")\nprint(len(duraklar))', 'Bölmek İngilizcede s ile başlar.', 'split', { p: ['rota = "Nuuk-Sisimiut-Qaanaaq"', 'rota = "A-B"'] }),
        yaz('Kareler', 'sayilar listesindeki her sayının karesinden oluşan listeyi yazdır.', '', 'print([s * s for s in sayilar])', 'Liste üreteci: [ifade for x in liste]', 'print([s * s for s in sayilar])', { p: ['sayilar = [1, 4, 6]', 'sayilar = [3, 10]'] }),
      ], [
        yaz('Sesli harf avı', 'sesli(metin) fonksiyonu metindeki a, e, i, o, u harflerinin sayısını döndürsün.', '', 'def sesli(metin):\n    n = 0\n    for harf in metin:\n        if harf in "aeiou":\n            n += 1\n    return n', 'Metnin harflerini for ile gezebilirsin.', 'if harf in "aeiou": n += 1, en sonda return n', { x: 'print(sesli("kutup"), sesli("grnl"), sesli("boncuk ve pamuk"))' }),
        hata('Sıralama tablosu', 'Süreler küçükten büyüğe yazılmalı ama None çıkıyor.', 'sureler = [52, 38, 47]\nsirali = sureler.sort()\nprint(sirali)\n', 'sureler = [52, 38, 47]\nsirali = sorted(sureler)\nprint(sirali)', '.sort() listeyi yerinde sıralar, cevap döndürmez.', 'sorted(sureler) yeni sıralı liste döndürür.'),
      ]],
    },
    /* ================= MAKİNE ÖĞRENMESİ ================= */
    {
      mod: 3, ad: 'Svalbard Veri İstasyonu', konu: 'Veri ve özet', gecit: [16],
      ders: 'Makine öğrenmesi veriyle başlar. Önce veriye bakarız: ortalama, en küçük, en büyük, hatalı ölçüm var mı?', ornek: 'veri = [4, 6, 8]\nort = sum(veri) / len(veri)\nprint(ort)',
      yol: [
        yaz('Ayı izleri', 'Ayak izi genişliklerinin ortalaması 20\'den büyükse ayi_var(), değilse guvenli() çalışsın.', '', 'ort = sum(izler) / len(izler)\nif ort > 20:\n    ayi_var()\nelse:\n    guvenli()', 'Ortalama: toplam bölü adet.', 'sum(izler) / len(izler) hesapla, sonra if ile karşılaştır.', { e: 'ayi', p: ['izler = [25, 31, 19]', 'izler = [8, 12, 30]'], f: ['ayi_var', 'guvenli'] }),
        hata('Bozuk sensör', 'Sensör arada -999 gönderiyor; bunlar gerçek ölçüm değil. Ortalamaya katma.', 'temiz = [v for v in veri]\nprint(sum(temiz) / len(temiz))\n', 'temiz = [v for v in veri if v != -999]\nprint(sum(temiz) / len(temiz))', 'Hatalı veri modeli bozar, önce temizlenir.', 'Üretecin sonuna if v != -999 ekle.', { e: 'firtina', p: ['veri = [-10, -999, -14]', 'veri = [-999, -20, -30, -999]'] }),
      ],
      durak: [[
        eksik('Ortalama', 'Bugünkü rüzgâr ölçümlerinin ortalamasını bul.', 'ruzgar = [30, 50, 40]\nort = sum(ruzgar) / ___(ruzgar)\nprint(ort)\n', 'ruzgar = [30, 50, 40]\nort = sum(ruzgar) / len(ruzgar)\nprint(ort)', 'Toplamı eleman sayısına bölmelisin.', 'len'),
        yaz('Etiketleri say', 'etiketler listesinde kaç tane "tipi" ve kaç tane "acik" var? Sırayla aynı satıra yazdır.', '', 'print(etiketler.count("tipi"), etiketler.count("acik"))', 'Listelerin .count() komutu var.', 'print(etiketler.count("tipi"), ...)', { p: ['etiketler = ["tipi", "acik", "tipi"]', 'etiketler = ["acik", "acik", "acik", "tipi"]'] }),
      ], [
        yaz('Ölçekleme', 'olcekle(x, enk, enb) fonksiyonu x değerini 0 ile 1 arasına getirsin: (x - enk) / (enb - enk)', '', 'def olcekle(x, enk, enb):\n    return (x - enk) / (enb - enk)', 'Formülü return ile geri ver.', 'Parantezleri unutma: önce çıkarma, sonra bölme.', { x: 'print(olcekle(5, 0, 10), olcekle(30, 20, 60))' }),
        tahmin('Hangi veri?', 'Modelin görmediği veriyle sınanması gerekir. Kod ne yazar?', 'veri = [1, 2, 3, 4, 5]\negitim = veri[:4]\ntest = veri[4:]\nprint(len(egitim), test)', ['4 [5]', '5 [4]', '4 [4, 5]', '3 [4, 5]'], '[:4] ilk dört elemanı alır.', '[4:] dördüncü sıradan sonuna kadar, yani yalnızca 5.'),
      ]],
    },
    {
      mod: 3, ad: 'Himalaya Geçidi', konu: 'Sınıflandırma', gecit: [17],
      ders: 'Sınıflandırma, bir örneğe etiket vermektir: "çığ" ya da "güvenli". Doğruluk, doğru tahminlerin bütün tahminlere oranıdır.', ornek: 'gercek = ["a", "b"]\ntahmin = ["a", "a"]\ndogru = 0\nfor g, t in [[gercek[i], tahmin[i]] for i in range(2)]:\n    if g == t:\n        dogru += 1\nprint(dogru / 2)',
      yol: [
        eksik('Çığ tahmini', 'Model eğimi 35\'ten büyük olan her yamaca "cig" etiketi veriyor.', 'def model(egim):\n    if egim ___ 35:\n        return "cig"\n    return "guvenli"\n\nfor e in yamaclar:\n    isaret(model(e))\n', 'def model(egim):\n    if egim > 35:\n        return "cig"\n    return "guvenli"\n\nfor e in yamaclar:\n    isaret(model(e))', 'Eşikten büyük olanlar tehlikeli.', '>', { e: 'cig', p: ['yamaclar = [20, 41, 35]', 'yamaclar = [50, 10]'], f: ['isaret'] }),
        yaz('Kurt mu köpek mi?', 'kuyruk açısı 30\'dan küçük ve göz parlaklığı 7\'den büyükse "kurt", değilse "köpek" döndüren tanı(kuyruk, goz) fonksiyonunu tani adıyla yaz.', '', 'def tani(kuyruk, goz):\n    if kuyruk < 30 and goz > 7:\n        return "kurt"\n    return "köpek"', 'İki koşulu and ile bağla.', 'if kuyruk < 30 and goz > 7: return "kurt"', { e: 'kurt', x: 'print(tani(10, 9), tani(10, 3), tani(60, 9))' }),
      ],
      durak: [[
        hata('Doğruluk oranı', 'Kod yanlışları sayıyor. Doğru tahminlerin oranını yazdırmalı.', 'dogru = 0\nfor i in range(len(gercek)):\n    if gercek[i] != tahmin[i]:\n        dogru += 1\nprint(dogru / len(gercek))\n', 'dogru = 0\nfor i in range(len(gercek)):\n    if gercek[i] == tahmin[i]:\n        dogru += 1\nprint(dogru / len(gercek))', 'Doğru tahmin, gerçek ile aynı olandır.', '!= yerine == yaz.', { p: ['gercek = [1, 0, 1, 1]\ntahmin = [1, 0, 0, 1]', 'gercek = [0, 0, 1]\ntahmin = [1, 1, 1]'] }),
        tahmin('Hep aynı cevap', 'Havanın 10 günde 9 gün açık olduğu yerde hep "açık" diyen model kaç doğrulukla çalışır?', 'gercek = ["açık"] * 9 + ["tipi"]\ndogru = gercek.count("açık")\nprint(dogru / 10)', ['0.9', '0.5', '1.0', '0.1'], '10 günün 9\'unda haklı çıkar.', 'Yüksek doğruluk her zaman iyi model demek değildir: tipiyi hiç bulamadı!'),
      ], [
        yaz('En iyi eşik', 'esikler listesindeki her eşik için dogruluk(esik) hazır. En yüksek doğruluğu veren eşiği yazdır.', 'en_iyi = -1\nsecilen = 0\n', 'en_iyi = -1\nsecilen = 0\nfor e in esikler:\n    d = dogruluk(e)\n    if d > en_iyi:\n        en_iyi = d\n        secilen = e\nprint(secilen)', 'Her eşiği dene, en iyisini sakla. Eğitim budur!', 'd = dogruluk(e); if d > en_iyi: iki değişkeni de güncelle.', { p: ['esikler = [10, 20, 30]\ndef dogruluk(e):\n    return 100 - abs(e - 22)', 'esikler = [5, 40, 60]\ndef dogruluk(e):\n    return 90 - abs(e - 60)'] }),
        sirala('Eğitim adımları', 'Bir makine öğrenmesi projesinin adımlarını sırala.', 'print("1. Veri topla")\nprint("2. Veriyi temizle")\nprint("3. Modeli eğit")\nprint("4. Yeni veriyle test et")', 'Model eğitilmeden test edilemez.', 'Temizlik eğitimden önce yapılır.'),
      ]],
    },
    {
      mod: 3, ad: 'Kuzey Buz Denizi', konu: 'En yakın komşu', gecit: [18],
      ders: 'KNN (en yakın komşu) yeni örneği eski örneklerle karşılaştırır ve en çok benzeyenlerin etiketini verir.', ornek: 'kayit = [[2, "ince"], [20, "kalın"]]\nx = 5\nprint(abs(x - 2), abs(x - 20))',
      yol: [
        yaz('Buz çatırtısı', 'uzaklik(a, b) fonksiyonu yaz: iki noktanın x ve y farklarının mutlak değerlerini toplasın. Noktalar [x, y] listesi.', '', 'def uzaklik(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])', 'abs() eksiyi atar. a[0] x, a[1] y değeridir.', 'return abs(a[0] - b[0]) + abs(a[1] - b[1])', { e: 'cig', x: 'print(uzaklik([0, 0], [3, 4]), uzaklik([5, 1], [2, 2]))' }),
        hata('Kutup ayısı', 'En yakın kaydı arıyoruz ama kod en uzağı buluyor.', 'rekor = 0\ncevap = ""\nfor boy, tur in kayit:\n    fark = abs(iz - boy)\n    if fark > rekor:\n        rekor = fark\n        cevap = tur\ntepki(cevap)\n', 'rekor = 9999\ncevap = ""\nfor boy, tur in kayit:\n    fark = abs(iz - boy)\n    if fark < rekor:\n        rekor = fark\n        cevap = tur\ntepki(cevap)', 'Küçük fark, büyük benzerlik demektir.', 'rekor büyük bir sayıyla başlasın (9999) ve > yerine < kullan.', { e: 'ayi', p: ['iz = 30\nkayit = [[33, "ayı"], [9, "tilki"], [15, "kurt"]]', 'iz = 10\nkayit = [[33, "ayı"], [9, "tilki"], [15, "kurt"]]'], f: ['tepki'] }),
      ],
      durak: [[
        eksik('Komşu oylaması', 'En yakın 3 komşunun etiketinde en çok geçen kazanır.', 'if komsular.count("balina") > komsular.___("fok"):\n    print("balina")\nelse:\n    print("fok")\n', 'if komsular.count("balina") > komsular.count("fok"):\n    print("balina")\nelse:\n    print("fok")', 'İki tarafta da aynı sayma komutu kullanılıyor.', 'count', { p: ['komsular = ["fok", "balina", "balina"]', 'komsular = ["fok", "fok", "balina"]'] }),
        yaz('En yakın üç', 'farklar listesindeki en küçük 3 değeri liste olarak yazdır.', '', 'print(sorted(farklar)[:3])', 'Önce sırala, sonra ilk üçünü al.', 'sorted(farklar)[:3]', { p: ['farklar = [9, 2, 7, 1, 5]', 'farklar = [40, 10, 30, 20]'] }),
      ], [
        yaz('Etiketleri çöz', 'yakinlar listesinde [uzaklık, etiket] çiftleri var. En yakın 3 komşunun etiketlerini liste olarak yazdır.', '', 'yakinlar.sort()\nprint([e for u, e in yakinlar[:3]])', 'Çiftler ilk sayıya göre sıralanır.', 'yakinlar.sort() sonra [e for u, e in yakinlar[:3]]', { p: ['yakinlar = [[5, "a"], [1, "b"], [3, "a"], [9, "c"]]', 'yakinlar = [[2, "x"], [8, "y"], [4, "z"], [1, "w"]]'] }),
        tahmin('k kaç olsun?', 'k = 1 iken tek bir hatalı kayıt bile sonucu değiştirir. Kod ne yazar?', 'k3 = ["fok", "balina", "balina"]\nprint(k3[0], max(k3.count("fok"), k3.count("balina")))', ['fok 2', 'balina 2', 'fok 1', 'fok 3'], 'k3[0] en yakın komşu.', '"balina" iki kez geçiyor, yani oylamada 2 oy var.'),
      ]],
    },
    {
      mod: 3, ad: 'Kuzey Kutbu', konu: 'Modeli eğitmek', gecit: [19],
      ders: 'Eğitim, hatayı azar azar küçültmektir: tahmin et, hatayı ölç, ağırlığı biraz düzelt, tekrarla.', ornek: 'w = 0\nfor tur in range(3):\n    hata = 10 - w\n    w += hata * 0.5\n    print(w)',
      yol: [
        hata('Son fırtına', 'Model w değerini öğrenmeli ama hata büyüyor. Düzeltme yönü ters.', 'w = 0\nfor tur in range(20):\n    hata = hedef - w\n    w = w - hata * 0.5\nayarla(round(w))\n', 'w = 0\nfor tur in range(20):\n    hata = hedef - w\n    w = w + hata * 0.5\nayarla(round(w))', 'w hedeften küçükse artması gerekir.', 'w = w - hata * 0.5 satırında eksiyi artı yap.', { e: 'firtina', p: ['hedef = 8', 'hedef = 30'], f: ['ayarla'] }),
        yaz('Şampiyonluk düellosu', 'Model süreyi w * yol + b ile tahmin ediyor. tahmin(yol) fonksiyonunu yaz.', '', 'def tahmin(yol):\n    return w * yol + b', 'w ve b hazır verilmiş değişkenler.', 'return w * yol + b', { e: 'duello', p: ['w = 2\nb = 5', 'w = 0.5\nb = 1'], x: 'print(tahmin(10), tahmin(4))' }),
      ],
      durak: [[
        yaz('Hata ölçümü', 'gercek ve tahmin listeleri için farkların mutlak değerlerinin ortalamasını yazdır.', 'toplam = 0\n', 'toplam = 0\nfor i in range(len(gercek)):\n    toplam += abs(gercek[i] - tahmin[i])\nprint(toplam / len(gercek))', 'Sıra numarasıyla iki listeyi birlikte gez.', 'toplam += abs(gercek[i] - tahmin[i]), sonunda len(gercek) değerine böl.', { p: ['gercek = [10, 20]\ntahmin = [12, 16]', 'gercek = [5, 5, 5]\ntahmin = [5, 8, 2]'] }),
        eksik('Öğrenme oranı', 'Ağırlık her turda hatanın yüzde 10\'u kadar düzelsin. Boşluğa ondalıklı sayı yaz.', 'w = 0\noran = ___\nfor tur in range(3):\n    w += (100 - w) * oran\nprint(round(w, 1))\n', 'w = 0\noran = 0.1\nfor tur in range(3):\n    w += (100 - w) * oran\nprint(round(w, 1))', 'Yüzde 10 = 10 / 100', 'Python\'da ondalık nokta ile yazılır: 0.1'),
      ], [
        yaz('Gerçek eğitim', 'Veri y = w * x kuralına uyuyor. 50 tur boyunca her x, y için w += (y - w * x) * 0.02 düzeltmesini yap. Sonunda round(w, 1) yazdır.', 'w = 0\n', 'w = 0\nfor tur in range(50):\n    for x, y in veri:\n        w += (y - w * x) * 0.02\nprint(round(w, 1))', 'İç içe iki döngü: dışta turlar, içte veri.', 'for tur in range(50): içinde for x, y in veri: içinde düzeltme satırı.', { p: ['veri = [[1, 3], [2, 6], [3, 9]]', 'veri = [[1, 5], [2, 10], [4, 20]]'] }),
        tahmin('Ezberleyen model', 'Eğitimde 1.0, testte 0.5 doğruluk alan model ezber yapmıştır. Kod ne yazar?', 'egitim = 1.0\ntest = 0.5\nif egitim - test > 0.2:\n    print("ezberledi")\nelse:\n    print("öğrendi")', ['ezberledi', 'öğrendi', '0.5', 'True'], 'İki doğruluk arasındaki fark kaç?', '0.5, 0.2\'den büyüktür. Buna aşırı öğrenme (overfitting) denir.'),
      ]],
    },
  ];

  /* Üşüyünce ateş yakma görevleri: düzeye göre */
  const ATES = [
    [yaz('Ateş yak', 'Köpekler üşüdü. Önce odun_koy(), sonra kibrit() çalıştır.', '', 'odun_koy()\nkibrit()', 'İki komut, iki satır.', 'Parantezleri unutma.', { f: ['odun_koy', 'kibrit'] }),
    hata('Islak odun', 'Odun kuruysa kibrit çak. Kodda bir işaret eksik.', 'if kuru == True\n    kibrit()\n', 'if kuru == True:\n    kibrit()', 'if satırının sonuna bak.', 'İki nokta ( : ) koy.', { p: ['kuru = True', 'kuru = False'], f: ['kibrit'] })],
    [yaz('Ateş yak', 'Ateşe 4 odun at. Döngü kullan.', '', 'for i in range(4):\n    odun_at()', 'range(4) dört kez döner.', 'for i in range(4): altında odun_at()', { f: ['odun_at'], n: [['For', 'for döngüsü kullanmalısın.']] }),
    eksik('Isı 20 olana kadar', 'Isı 20\'den küçükken odun at.', 'while isi ___ 20:\n    odun_at()\n    isi += 5\n', 'while isi < 20:\n    odun_at()\n    isi += 5', 'Ne zamana kadar devam edeceğiz?', '<', { p: ['isi = 5', 'isi = 20'], f: ['odun_at'] })],
    [yaz('Ateş yak', 'yak(n) fonksiyonu yaz: n kez odun_at() çalıştırsın. Sonra yak(3) ile çağır.', '', 'def yak(n):\n    for i in range(n):\n        odun_at()\n\nyak(3)', 'Fonksiyonun içinde for i in range(n): kullan.', 'def yak(n): / for i in range(n): / odun_at()', { f: ['odun_at'], x: 'yak(2)' }),
    hata('Odun deposu', 'Kuru odunların listesini yak. Kod ıslakları seçiyor.', 'kuru = [ad for ad, d in odun.items() if d == "ıslak"]\nyak(kuru)\n', 'kuru = [ad for ad, d in odun.items() if d == "kuru"]\nyak(kuru)', 'Koşuldaki metne bak.', '"ıslak" yerine "kuru" yaz.', { p: ['odun = {"çam": "kuru", "meşe": "ıslak", "kayın": "kuru"}'], f: ['yak'] })],
    [yaz('Ateş yak', 'Son ısı ölçümlerinin ortalaması 0\'dan küçükse ates_yak() çalıştır.', '', 'if sum(isi) / len(isi) < 0:\n    ates_yak()', 'Ortalama: sum / len', 'if sum(isi) / len(isi) < 0:', { p: ['isi = [-5, -9, 2]', 'isi = [3, 4]'], f: ['ates_yak'] }),
    eksik('Isı modeli', 'Model her odunun 6 derece ısıttığını öğrendi. 3 odunla ısıyı tahmin et.', 'def tahmin(odun):\n    return ilk + 6 * ___\n\nates_yak(tahmin(3))\n', 'def tahmin(odun):\n    return ilk + 6 * odun\n\nates_yak(tahmin(3))', 'Tahmin odun sayısına bağlı olmalı.', 'Boşluğa parametrenin adını yaz.', { p: ['ilk = -10', 'ilk = 2'], f: ['ates_yak'], x: 'print(tahmin(5))' })],
  ];

  /* Ayı yetişince kaçış görevleri: düzeye göre */
  const KACIS = [
    yaz('Ayı yetişti!', 'Önce yem_at() ile ayıyı oyala, sonra kos() ile uzaklaş.', '', 'yem_at()\nkos()', 'İki komut, iki satır.', 'yem_at() üstte, kos() altta.', { f: ['yem_at', 'kos'] }),
    yaz('Ayı yetişti!', 'Döngüyle 3 kez yem_at() çalıştır, döngü bitince bir kez kos().', '', 'for i in range(3):\n    yem_at()\nkos()', 'kos() döngünün dışında olmalı.', 'for i in range(3): altında yem_at(); en solda kos()', { f: ['yem_at', 'kos'], n: [['For', 'for döngüsü kullanmalısın.']] }),
    yaz('Ayı yetişti!', 'kac(n) fonksiyonu yaz: n kez yem_at(), sonra bir kez kos() çalıştırsın. Ardından kac(2) ile çağır.', '', 'def kac(n):\n    for i in range(n):\n        yem_at()\n    kos()\n\nkac(2)', 'Fonksiyonun içinde for i in range(n): olmalı.', 'kos() fonksiyonun içinde ama döngünün dışında.', { f: ['yem_at', 'kos'], x: 'kac(1)' }),
    yaz('Ayı yetişti!', 'Ayının hizlar listesindeki ortalama hızı 20\'den büyükse yem_at(), değilse kos() çalışsın.', '', 'if sum(hizlar) / len(hizlar) > 20:\n    yem_at()\nelse:\n    kos()', 'Ortalama: sum / len', 'if sum(hizlar) / len(hizlar) > 20:', { p: ['hizlar = [25, 30, 18]', 'hizlar = [12, 20]'], f: ['yem_at', 'kos'] }),
  ];
  /* Paran yetmezse veterinere kodla ödeme */
  const VET = [
    yaz('Veterinere yardım', 'Köpeğin iyileşmesi için önce muayene(), sonra ilac() çalıştır.', '', 'muayene()\nilac()', 'İki komut, iki satır.', 'muayene() üstte olmalı.', { f: ['muayene', 'ilac'] }),
    yaz('Veterinere yardım', 'hastalar listesindeki her köpek için ilac(kopek) çalıştır.', '', 'for kopek in hastalar:\n    ilac(kopek)', 'Listeyi for ile gez.', 'for kopek in hastalar: altında ilac(kopek)', { p: ['hastalar = ["Duman", "Pamuk"]', 'hastalar = ["Boncuk"]'], f: ['ilac'] }),
    yaz('Veterinere yardım', 'doz(kilo) fonksiyonu yaz: her 10 kilo için 1 ilaç döndürsün (tam bölme).', '', 'def doz(kilo):\n    return kilo // 10', 'Tam bölme işareti //', 'return kilo // 10', { x: 'print(doz(30), doz(45))' }),
    yaz('Veterinere yardım', 'atesler listesinde 39\'dan büyük olanları hastalık say. Her biri için ilac(a) çalıştır.', '', 'for a in atesler:\n    if a > 39:\n        ilac(a)', 'Döngünün içine bir if gerekir.', 'for a in atesler: içinde if a > 39: içinde ilac(a)', { p: ['atesler = [38, 40, 41]', 'atesler = [39, 42]'], f: ['ilac'] }),
  ];

  /* ---------- denetim ---------- */
  function calis(t, kod, pre, ev) {
    const out = [], fns = {}; let line = 0;
    for (const f of t.f || []) fns[f] = (...a) => { const s = `${f}(${a.map(MiniPy.str).join(', ')})`; out.push(s); ev && ev.push({ k: 'komut', t: s, line }); return null; };
    MiniPy.run(kod, { fns, pre, post: t.x, print: s => { out.push(s); ev && line && ev.push({ k: 'yaz', t: s, line }); }, line: (l, vars) => { line = l; ev && ev.push({ k: 'satir', line: l, vars }); } });
    return out;
  }
  const duz = a => a.join('\n').split('\n').map(s => s.trimEnd()).join('\n').trim();
  function sina(t, kod) {
    if (t.t === 'ornek' && kod.trim() !== t.c.trim()) return { ok: false, ev: [], msg: 'Bu adımda örneği değiştirmeden çalıştır. Baştan yaz düğmesi örneği geri getirir.' };
    if (t.t === 'tahmin') return { ok: kod === t.o[0], ev: [], msg: 'Bu değil. Kodu satır satır, kendin bilgisayarmışsın gibi oku.' };
    const pre = t.p || ['']; let ilk = null;
    if (!kod.trim()) return { ok: false, ev: [], msg: 'Henüz kod yazmadın.' };
    for (let i = 0; i < pre.length; i++) {
      const ev = [], bek = duz(calis(t, t.c, pre[i])); let out;
      try { out = duz(calis(t, kod, pre[i], ev)); }
      catch (e) { if (!(e instanceof MiniPy.PyErr)) return { ok: false, ev, msg: 'Beklenmedik bir şey oldu: ' + e.message }; if (e.type === 'SonsuzDöngü') ev.length = Math.min(ev.length, 30); return { ok: false, ev, msg: e.message, py: e.type, line: e.line, pre: pre[i] }; }
      if (out !== bek) return { ok: false, ev, pre: pre[i], msg: (i ? 'İlk değerlerle doğru ama başka değerlerle yanlış çıkıyor. ' : '') + 'Kod çalıştı ama sonuç beklenen değil.', bek, out };
      ilk = ilk || ev;
    }
    const seen = new Set(); MiniPy.walk(MiniPy.parse(kod), n => seen.add(n.n)); const miss = (t.n || []).find(q => q[1] && !seen.has(q[0]));
    return miss ? { ok: false, ev: ilk, msg: 'Sonuç doğru ama ' + miss[1] } : { ok: true, ev: ilk };
  }
  Object.assign(root.PK, { MOD, ETAP, ATES, KACIS, VET, sina });
})(typeof window === 'undefined' ? globalThis : window);
