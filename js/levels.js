/* PyKızak – bölümler ve oyun dünyası.
   Harita: her üçlü bir sıra (sol, orta, sağ). . boş  K kaya  C çatlak  P paket
   Yeni bölüm eklemek için LEVELS dizisine bir nesne eklemen yeterli. */
(function (root) {
  'use strict';
  const DOGS = ['Boncuk', 'Karabaş', 'Duman', 'Pamuk'];
  const REGIONS = [
    { ad: 'Köy çıkışı', konu: 'Komutlar ve değişkenler' },
    { ad: 'Donmuş göl', konu: 'Döngüler ve listeler' },
    { ad: 'Sis vadisi', konu: 'Koşullar ve while' },
    { ad: 'Kutup ışıkları', konu: 'Kendi fonksiyonların' },
  ];

  function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rows = s => s.trim().split(/\s+/);
  /* Her zaman çözülebilen rastgele yol üretir. kinds: 'C','P','K' */
  function gen(seed, n, kinds, lane, deco) {
    const R = rng(seed), g = Array.from({ length: n + 1 }, () => ['.', '.', '.']), free = new Set();
    let r = 0, l = lane, last = '';
    const keep = (a, b) => free.add(a + ',' + b);
    keep(0, l);
    while (r < n) {
      const o = ['.'];
      if (r < n - 1 && last !== 'K') {
        if (kinds.includes('C') && r + 2 < n) o.push('C', 'C');
        if (kinds.includes('P')) o.push('P', 'P');
        if (kinds.includes('K') && l < 2) o.push('K', 'K');
      }
      const k = o[Math.floor(R() * o.length)];
      if (k === 'K') { g[r + 1][l] = 'K'; l++; keep(r, l); r++; keep(r, l); }
      else if (k === 'C') { g[r + 1][l] = 'C'; r += 2; keep(r, l); }
      else { if (k === 'P') g[r + 1][l] = 'P'; r++; keep(r, l); }
      last = k;
    }
    if (deco) for (let i = 1; i < n; i++) for (let c = 0; c < 3; c++) if (g[i][c] === '.' && !free.has(i + ',' + c) && R() < .3) g[i][c] = 'K';
    return g.map(x => x.join(''));
  }

  const LEVELS = [
    {
      r: 0, ad: 'Haydi Boncuk!', kavram: 'Komut çalıştırmak',
      hikaye: 'Fırtına yolları kapattı. Dağ köyüne ilaç yetiştirecek tek kişi Deniz ve dört köpeği. Köpekler senin yazdığın Python komutlarını dinliyor.',
      gorev: 'Kızağı 4 adım ilerlet ve köye ulaş.',
      ders: 'Python\'da bir işi yaptırmak için komutun adını yazıp parantez koyarsın. Parantezin içindeki sayı köpeklere kaç adım gideceklerini söyler.',
      ornek: 'ileri()     # 1 adım\nileri(3)    # 3 adım',
      basla: '# Köy 4 adım ötede\nileri(1)\n', maps: [rows('... ... ... ... ...')], par: 1,
      ipucu: ['Şu an kızak 1 adım gidiyor. Kaç adım daha lazım?', 'Parantezin içindeki 1 yerine 4 yaz.'], cozum: 'ileri(4)', cmd: ['ileri(1)'],
    },
    {
      r: 0, ad: 'Kayaların arasından', kavram: 'Sıralı çalışma',
      hikaye: 'Yolun ortasına kayalar yuvarlanmış. Köpekler akıllı ama nereye döneceklerini onlara sen söyleyeceksin.',
      gorev: 'Kayalara çarpmadan köye var. Dönmek kızağı yan şeride geçirir.',
      ders: 'Python satırları yukarıdan aşağıya, sırayla okur. Satırların yerini değiştirirsen kızağın yolu da değişir.',
      ornek: 'ileri(2)\nsola()     # soldaki şeride geç\nsaga()     # sağdaki şeride geç',
      basla: 'ileri(2)\nsola()\n', maps: [rows('... ... ... .K. ... K.. ... ...')], par: 5,
      ipucu: ['Aşağıdaki haritaya bak: ilk kaya 3. sırada ve ortada.', 'Sola geçtikten sonra 2 adım git. Önüne yeni bir kaya çıkacak, bu kez sağa geç.'],
      cozum: 'ileri(2)\nsola()\nileri(2)\nsaga()\nileri(3)', cmd: ['ileri(1)', 'sola()', 'saga()'],
    },
    {
      r: 0, ad: 'İlaç kutuları', kavram: 'Metin ve print()',
      hikaye: 'Rüzgâr ilaç kutularını kızaktan düşürmüş. Deniz hepsini toplamalı, sonra köye haber vermeli.',
      gorev: 'İki kutuyu da al, köye var ve print() ile bir mesaj yaz.',
      ders: 'print() parantez içindekini ekrana yazar. Yazılar (metinler) tırnak içinde olur. al() kızağın bulunduğu yerdeki kutuyu alır, saga() kızağı sağ şeride geçirir.',
      ornek: 'al()\nprint("Kutu bende!")',
      basla: 'ileri(2)\nal()\n', maps: [rows('... ... .P. ... ... ..P ... ...')], par: 7, needOut: 1,
      ipucu: ['İkinci kutu 5. sırada, sağ şeritte.', 'Sağa geç, 3 adım git, al. Köye varınca print("Ulaştık!") yaz.'],
      cozum: 'ileri(2)\nal()\nsaga()\nileri(3)\nal()\nileri(2)\nprint("Ulaştık!")', cmd: ['ileri(1)', 'sola()', 'saga()', 'al()', 'print("")'],
    },
    {
      r: 0, ad: 'Pusuladaki sayı', kavram: 'Değişken',
      hikaye: 'Deniz pusuladan mesafeyi okuyup defterine yazdı. Aynı sayı yolda iki kez lazım olacak.',
      gorev: 'yol değişkenine doğru sayıyı ver; aynı değişkeni iki kez kullanarak köye var.',
      ders: 'Değişken, üstünde adı yazan bir kutudur. "=" işareti kutunun içine değer koyar. Kutunun adını yazınca Python içindeki değeri kullanır.',
      ornek: 'kutu = 3\nileri(kutu)   # 3 adım gider',
      basla: 'yol = 2\nileri(yol)\nsola()\nileri(yol)\n', maps: [rows('... ... ... ... ... .K. .K. .K. ...')], par: 4,
      need: [['Assign', 'Bu görevde bir değişken oluşturmalısın: yol = ...']],
      ipucu: ['İlk kaya 5. sırada. Ona çarpmadan en fazla kaç adım gidebilirsin?', 'yol = 4 yaz. Değişkeni bir kez değiştirince iki ileri(yol) satırı da değişir.'],
      cozum: 'yol = 4\nileri(yol)\nsola()\nileri(yol)', cmd: ['ileri(yol)', 'sola()', 'saga()', 'yol = '],
    },
    {
      r: 1, ad: 'Buzun üstünde altı kutu', kavram: 'for döngüsü',
      hikaye: 'Donmuş gölde altı kutu art arda dizilmiş. Aynı iki komutu altı kez yazmak yerine Python\'a tekrar ettir.',
      gorev: 'for döngüsüyle altı kutuyu da topla ve karşı kıyıya geç.',
      ders: 'for döngüsü altındaki satırları tekrarlar. range(6) "6 kez" demektir. Tekrarlanacak satırlar 4 boşluk içeriden yazılır.',
      ornek: 'for i in range(3):\n    ileri()\n    al()',
      basla: 'for i in range(2):\n    ileri()\n    al()\n', maps: [rows('... .P. .P. .P. .P. .P. .P. ...')], par: 4,
      need: [['For', 'Kutuları for döngüsüyle toplamalısın.']],
      ipucu: ['range() içindeki sayı kaç kez döneceğini belirler. Kaç kutu var?', 'Döngü bitince köye 1 adım kalıyor. Son ileri() satırını boşluk bırakmadan, en baştan yaz.'],
      cozum: 'for i in range(6):\n    ileri()\n    al()\nileri()', cmd: ['ileri()', 'al()', 'for i in range(3):\n    '],
    },
    {
      r: 1, ad: 'Zikzak buz', kavram: 'Deseni bulmak',
      hikaye: 'Göldeki buz kütleleri düzenli bir zikzak çiziyor. Deseni bulursan uzun yol kısacık bir koda sığar.',
      gorev: 'Tekrar eden hareketi bul ve döngüye koy.',
      ders: 'Uzun bir yolu parçalara ayır: hangi hareketler aynı sırayla tekrarlanıyor? O parça döngünün gövdesidir.',
      ornek: 'for i in range(2):\n    ileri(1)\n    saga()\n    ileri(1)\n    sola()',
      basla: 'ileri(2)\nsola()\nileri(2)\nsaga()\n', maps: [rows('... ... ... .K. ... K.. ... .K. ... K.. ... .K. ...')], par: 5,
      need: [['For', 'Bu zikzağı for döngüsüyle geçmelisin.']],
      ipucu: ['Hazır dört satır desenin bir turu. Bu tur kaç kez tekrarlanmalı?', 'En üste for i in range(3): yaz, dört satırı da 4 boşluk içeri al.'],
      cozum: 'for i in range(3):\n    ileri(2)\n    sola()\n    ileri(2)\n    saga()', cmd: ['ileri(2)', 'sola()', 'saga()', 'for i in range(3):\n    '],
    },
    {
      r: 1, ad: 'Aç köpek koşmaz', kavram: 'Liste ve for', isim: 1, ac: 1,
      hikaye: 'Mola bitti ama köpekler aç. Karnı doymayan köpek kızağı çekmez. Takımın adları bir listede duruyor.',
      gorev: 'Listedeki her köpeği besle, sonra 6 adım ilerle.',
      ders: 'Liste birçok değeri sırayla tutar ve köşeli parantezle yazılır. for ile listenin elemanlarını tek tek eline alabilirsin.',
      ornek: 'renkler = ["mavi", "beyaz"]\nfor renk in renkler:\n    print(renk)',
      basla: 'takim = ["Boncuk", "Karabaş", "Duman", "Pamuk"]\nbesle("Boncuk")\n', maps: [rows('... ... ... ... ... ... ...')], par: 4,
      need: [['For', 'Köpekleri for döngüsüyle tek tek beslemelisin.']],
      ipucu: ['for kopek in takim: satırı her turda sıradaki köpeğin adını kopek değişkenine koyar.', 'Döngünün içine besle(kopek) yaz. kopek burada tırnaksız, çünkü bir değişken.'],
      cozum: 'takim = ["Boncuk", "Karabaş", "Duman", "Pamuk"]\nfor kopek in takim:\n    besle(kopek)\nileri(6)', cmd: ['besle(kopek)', 'ileri(6)', 'for kopek in takim:\n    '],
    },
    {
      r: 1, ad: 'Lider en önde', kavram: 'Listeyi değiştirmek', isim: 1, kosum: 1,
      hikaye: 'Boncuk takıma geç katıldı ama yolu en iyi bilen o. Köpekler listedeki sırayla koşuma bağlanır, yani lider listenin ilk elemanı olmalı.',
      gorev: 'Boncuk\'u listenin en başına ekle, takımı koşuma bağla, lideri yazdır ve köye git.',
      ders: 'Listede sıra 0\'dan başlar: takim[0] ilk elemandır. append() sona, insert(0, ...) en başa ekler.',
      ornek: 'canta = ["ip", "fener"]\ncanta.append("harita")     # sona\ncanta.insert(0, "pusula")  # başa\nprint(canta[0])            # pusula',
      basla: 'takim = ["Duman", "Karabaş", "Pamuk"]\ntakim.append("Boncuk")\nkosum(takim)\nileri(5)\n', maps: [rows('... ... ... ... ... ...')], par: 5, needOut: 'Boncuk',
      ipucu: ['append Boncuk\'u en arkaya koydu. En öne koyan komut insert.', 'takim.insert(0, "Boncuk") yaz. Lideri göstermek için print(takim[0]) ekle.'],
      cozum: 'takim = ["Duman", "Karabaş", "Pamuk"]\ntakim.insert(0, "Boncuk")\nkosum(takim)\nprint(takim[0])\nileri(5)', cmd: ['takim.insert(0, "")', 'kosum(takim)', 'print(takim[0])', 'ileri(5)'],
    },
    {
      r: 2, ad: 'Buz çatladı!', kavram: 'if / else',
      hikaye: 'Siste ilerisi görünmüyor ve çatlakların yeri her gün değişiyor. Kod, önünde ne olduğuna bakıp kendisi karar vermeli.',
      gorev: 'Önünde çatlak varsa zıpla, yoksa ilerle. Kodun farklı yollarda da çalışmalı.',
      ders: 'if "eğer" demektir. Koşul doğruysa altındaki satır, değilse else altındaki satır çalışır. Eşit mi diye sorarken iki eşittir ( == ) kullanılır.',
      ornek: 'if onumde() == "kaya":\n    saga()\nelse:\n    ileri()',
      basla: 'for i in range(12):\n    ileri()\n', maps: [gen(3, 12, 'C', 1), gen(8, 12, 'C', 1), gen(21, 12, 'C', 1)], par: 5,
      need: [['If', 'Karar vermek için if kullanmalısın.']],
      ipucu: ['onumde() sana "bos", "catlak", "kaya" ya da "paket" cevabını verir.', 'Döngünün içi: if onumde() == "catlak": altında zipla(), else: altında ileri().'],
      cozum: 'for i in range(12):\n    if onumde() == "catlak":\n        zipla()\n    else:\n        ileri()', cmd: ['ileri()', 'zipla()', 'if onumde() == "catlak":\n        ', 'else:\n        '],
    },
    {
      r: 2, ad: 'Üç yollu karar', kavram: 'elif', lane: 0,
      hikaye: 'Bu kez siste hem çatlak hem kaya var. Çatlağın üstünden zıplanır ama kaya çok yüksek; onun yanından dolaşmak gerekir.',
      gorev: 'Çatlakta zıpla, kayada sağa geç, yol boşsa ilerle.',
      ders: 'İkiden fazla seçenek varsa araya elif girer. Python koşulları sırayla dener ve ilk doğru olanı çalıştırır.',
      ornek: 'if hava == "kar":\n    print("Bere tak")\nelif hava == "sis":\n    print("Feneri yak")\nelse:\n    print("Yola devam")',
      basla: 'for i in range(16):\n    if onumde() == "catlak":\n        zipla()\n    else:\n        ileri()\n', maps: [gen(5, 13, 'CK', 0), gen(12, 13, 'CK', 0), gen(33, 13, 'CK', 0)], par: 7,
      need: [['If', 'Karar vermek için if ve elif kullanmalısın.']],
      ipucu: ['if ile else arasına üçüncü bir seçenek eklemen gerekiyor.', 'elif onumde() == "kaya": yaz, altına saga() koy.'],
      cozum: 'for i in range(16):\n    if onumde() == "catlak":\n        zipla()\n    elif onumde() == "kaya":\n        saga()\n    else:\n        ileri()', cmd: ['ileri()', 'zipla()', 'saga()', 'elif onumde() == "kaya":\n        '],
    },
    {
      r: 2, ad: 'Köy ne kadar uzakta?', kavram: 'while döngüsü',
      hikaye: 'Mesafe tabelası karın altında kalmış. Kaç adım olduğunu bilmiyorsun; varana kadar gitmelisin.',
      gorev: 'while ile köye varana kadar ilerle, yoldaki kutuları topla.',
      ders: 'for kaç kez döneceğini bilir, while ise koşul doğru olduğu sürece döner. vardik() köye ulaşınca True olur; not bunu tersine çevirir.',
      ornek: 'while not vardik():\n    ileri()',
      basla: 'while not vardik():\n    ileri()\n', maps: [gen(4, 9, 'P', 1), gen(9, 14, 'P', 1), gen(17, 11, 'P', 1)], par: 6,
      need: [['While', 'Mesafe bilinmediği için while kullanmalısın.']],
      ipucu: ['Döngünün içinde önce önüne bak: kutu var mı?', 'if onumde() == "paket": altına ileri() ve al(), else: altına ileri() yaz.'],
      cozum: 'while not vardik():\n    if onumde() == "paket":\n        ileri()\n        al()\n    else:\n        ileri()', cmd: ['ileri()', 'al()', 'if onumde() == "paket":\n        ', 'else:\n        '],
    },
    {
      r: 2, ad: 'Yorulan patiler', kavram: 'while + if', enerji: 3,
      hikaye: 'Köpekler her adımda bir enerji harcıyor. İyi bir kızakçı takımı ne zaman dinlendireceğini bilir. Fazla mola verirsen de hava kararır.',
      gorev: 'Enerji bitince mola ver, sonra devam et. En fazla 4 mola hakkın var.',
      ders: 'enerji() kalan enerjiyi sayı olarak verir. Sayıları ==, <, > ile karşılaştırabilirsin. mola() enerjiyi 5\'e doldurur.',
      ornek: 'if enerji() < 3:\n    print("Yorulmaya başladılar")',
      basla: 'while not vardik():\n    ileri()\n', maps: [rows('... '.repeat(12)), rows('... '.repeat(17)), rows('... '.repeat(10))], par: 4,
      need: [['While', 'Mesafe değiştiği için while kullanmalısın.'], ['If', 'Mola zamanını if ile belirlemelisin.']],
      ipucu: ['İlerlemeden hemen önce enerjiyi kontrol et.', 'if enerji() == 0: altına mola() yaz. ileri() satırı if\'in dışında kalsın.'],
      cozum: 'while not vardik():\n    if enerji() == 0:\n        mola()\n    ileri()', cmd: ['ileri()', 'mola()', 'if enerji() == 0:\n        '],
    },
    {
      r: 3, ad: 'Köpeklere yeni numara', kavram: 'def ile fonksiyon',
      hikaye: 'Gece çöktü, gökyüzü yeşile boyandı. Boncuk yeni bir numara öğrenmeye hazır: çatlağın üstünden atlayıp hemen arkasındaki kutuyu kapmak.',
      gorev: 'Zıplayıp kutuyu alan bir fonksiyon yaz ve onu üç kez çağır.',
      ders: 'def ile kendi komutunu üretirsin. Tanımlamak yetmez; çalışması için adını parantezle çağırman gerekir.',
      ornek: 'def selam():\n    print("Hav!")\n    print("Hav hav!")\n\nselam()',
      basla: 'def atla_kap():\n    zipla()\n    # kutuyu burada al\n\natla_kap()\nileri(2)\n', maps: [rows('... .C. .P. ... ... .C. .P. ... .C. .P. ...')], par: 9,
      need: [['Def', 'Kendi fonksiyonunu def ile tanımlamalısın.']],
      ipucu: ['Fonksiyonun içine al() ekle. zipla() ile aynı hizada olsun.', 'Haritadaki boşlukları say: ilk numaradan sonra 2 adım, ikinciden sonra 1 adım var.'],
      cozum: 'def atla_kap():\n    zipla()\n    al()\n\natla_kap()\nileri(2)\natla_kap()\nileri(1)\natla_kap()\nileri(1)', cmd: ['atla_kap()', 'zipla()', 'al()', 'ileri(1)'],
    },
    {
      r: 3, ad: 'Büyüyen slalom', kavram: 'Parametre',
      hikaye: 'Slalom pistinde her dönüş bir öncekinden uzun. Hareket aynı, yalnızca adım sayısı değişiyor.',
      gorev: 'Adım sayısını dışarıdan alan slalom(adim) fonksiyonunu tamamla ve 1, 2, 3 ile çağır.',
      ders: 'Parantezin içindeki isme parametre denir. Fonksiyonu çağırırken verdiğin sayı o isme konur; aynı fonksiyon her seferinde farklı çalışır.',
      ornek: 'def havla(kez):\n    print("Hav " * kez)\n\nhavla(1)\nhavla(3)',
      basla: 'def slalom(adim):\n    ileri(1)\n    saga()\n    ileri(1)\n    sola()\n\nslalom(1)\nslalom(2)\nslalom(3)\n', maps: [rows('... ... ... ..K ... .K. ... ..K ... ... .K. ... ...')], par: 8,
      need: [['Def', 'Bu görevde def ile fonksiyon yazmalısın.']],
      ipucu: ['Fonksiyonun içinde sayı yerine parametrenin adını kullan.', 'İki ileri(1) satırını da ileri(adim) yap.'],
      cozum: 'def slalom(adim):\n    ileri(adim)\n    saga()\n    ileri(adim)\n    sola()\n\nslalom(1)\nslalom(2)\nslalom(3)', cmd: ['ileri(adim)', 'saga()', 'sola()', 'slalom(1)'],
    },
    {
      r: 3, ad: 'Kızağın terazisi', kavram: 'return', yuk: [[4, 2, 5], [3, 8, 1, 6], [7, 7]],
      hikaye: 'Her gün farklı ağırlıkta kutular geliyor. Köpekler toplam yükü bilmeden yola çıkmıyor.',
      gorev: 'Listedeki ağırlıkları toplayıp geri döndüren bir fonksiyon yaz, sonucu yukle() ile bildir ve 6 adım git.',
      ders: 'return fonksiyonun cevabını geri verir; o cevabı değişkene koyabilir ya da başka bir komuta gönderebilirsin.',
      ornek: 'def iki_kati(x):\n    return x * 2\n\nprint(iki_kati(5))   # 10',
      basla: 'agirliklar = kargo()\nprint(agirliklar)\n\ndef topla(liste):\n    toplam = 0\n    for kg in liste:\n        toplam = kg\n    return toplam\n\nyukle(topla(agirliklar))\nileri(6)\n', maps: [rows('... ... ... ... ... ... ...'), rows('... ... ... ... ... ... ...'), rows('... ... ... ... ... ... ...')], par: 8,
      need: [['Return', 'Sonucu return ile geri döndürmelisin.']],
      ipucu: ['toplam = kg her turda eski toplamı siliyor. Değişkenler panelinde izle.', 'toplam = toplam + kg yaz (kısası toplam += kg).'],
      cozum: 'agirliklar = kargo()\n\ndef topla(liste):\n    toplam = 0\n    for kg in liste:\n        toplam += kg\n    return toplam\n\nyukle(topla(agirliklar))\nileri(6)', cmd: ['toplam += kg', 'return toplam', 'yukle(topla(agirliklar))', 'ileri(6)'],
    },
    {
      r: 3, ad: 'Fırtınanın son gecesi', kavram: 'Hepsi bir arada', lane: 0,
      hikaye: 'Son köy, son gece. Kayalar, çatlaklar ve dağılmış ilaç kutuları var. Yolu kimse bilmiyor; Boncuk\'a öyle bir kod yaz ki her yoldan geçebilsin.',
      gorev: 'Varana kadar git: çatlakta zıpla, kayada sağa geç, kutuları topla.',
      ders: 'Artık while, if, elif ve else elinde. Önce ne yapacağını Türkçe cümlelerle düşün, sonra her cümleyi bir Python satırına çevir.',
      ornek: 'durum = onumde()\nif durum == "catlak":\n    zipla()',
      basla: 'while not vardik():\n    durum = onumde()\n    # sıra sende\n    ileri()\n', maps: [gen(41, 17, 'CPK', 0, 1), gen(52, 20, 'CPK', 0, 1), gen(67, 15, 'CPK', 0, 1)], par: 11,
      need: [['While', 'Mesafe bilinmiyor; while kullanmalısın.'], ['If', 'Önündekine göre karar vermek için if kullanmalısın.']],
      ipucu: ['Dört durum var: catlak, kaya, paket ve boş yol. Biri if, ikisi elif, sonuncusu else.', 'Paket durumunda iki satır gerekir: ileri() ve ardından al().'],
      cozum: 'while not vardik():\n    durum = onumde()\n    if durum == "catlak":\n        zipla()\n    elif durum == "kaya":\n        saga()\n    elif durum == "paket":\n        ileri()\n        al()\n    else:\n        ileri()', cmd: ['ileri()', 'zipla()', 'saga()', 'al()', 'if durum == "catlak":\n        ', 'elif durum == "kaya":\n        '],
    },
    /* ---- makine öğrenmesi geçitleri: onumde() yok, sensör var ---- */
    {
      r: 3, ad: 'Elle yazılmış kural', kavram: 'Sensör ve eşik', sensor: 1, olcek: [1, 1, 1],
      hikaye: 'Sis çok yoğun, onumde() çalışmıyor. Elinde yalnızca buzun kalınlığını santimetre olarak ölçen olc() var.',
      gorev: 'Buz 10 cm\'den inceyse zıpla, değilse ilerle.', basla: 'while not vardik():\n    kalinlik = olc()\n    ileri()\n',
      maps: [gen(3, 11, 'C', 1), gen(14, 13, 'C', 1), gen(26, 12, 'C', 1)], par: 6, ipucu: ['olc() bir sayı verir. Bu sayıyı 10 ile karşılaştır.', 'if kalinlik < 10: altına zipla(), else: altına ileri() yaz.'],
      cozum: 'while not vardik():\n    kalinlik = olc()\n    if kalinlik < 10:\n        zipla()\n    else:\n        ileri()', cmd: ['if kalinlik < 10:\n        ', 'zipla()', 'else:\n        ', 'ileri()'],
    },
    {
      r: 3, ad: 'Eşiği veriden öğren', kavram: 'Eğitim verisi', sensor: 1, olcek: [1, 4, 2.5],
      hikaye: 'Her bölgede sensörün birimi farklı, yani 10 kuralı her yerde işe yaramıyor. Eşiği geçmiş kayıtlardan bulmalısın.',
      gorev: 'kayitlar() içindeki ince ve kalın ölçümlerden eşiği hesapla, sonra bu eşikle ilerle.', basla: 'ince = []\nkalin = []\nfor deger, etiket in kayitlar():\n    if etiket == "ince":\n        ince.append(deger)\n    else:\n        kalin.append(deger)\n\nesik = 10\n\nwhile not vardik():\n    if olc() < esik:\n        zipla()\n    else:\n        ileri()\n',
      maps: [gen(5, 11, 'C', 1), gen(19, 12, 'C', 1), gen(28, 12, 'C', 1)], par: 13, ipucu: ['En kalın "ince" ile en ince "kalin" değerin tam ortası iyi bir eşiktir.', 'esik = (max(ince) + min(kalin)) / 2'],
      cozum: 'ince = []\nkalin = []\nfor deger, etiket in kayitlar():\n    if etiket == "ince":\n        ince.append(deger)\n    else:\n        kalin.append(deger)\n\nesik = (max(ince) + min(kalin)) / 2\n\nwhile not vardik():\n    if olc() < esik:\n        zipla()\n    else:\n        ileri()', cmd: ['max(ince)', 'min(kalin)', 'print(ince)'],
    },
    {
      r: 3, ad: 'En yakın komşu', kavram: 'Tahmin', sensor: 1, olcek: [2, 1, 5],
      hikaye: 'Bu kez eşik yok. Yeni ölçüme en çok benzeyen eski kaydı bul ve onun etiketine güven.',
      gorev: 'tahmin(x) fonksiyonunu tamamla: x\'e en yakın kaydın etiketini döndürsün.', basla: 'veri = kayitlar()\n\ndef tahmin(x):\n    en_yakin = 9999\n    cevap = ""\n    for deger, etiket in veri:\n        fark = abs(x - deger)\n        # daha yakınsa en_yakin ve cevap değişmeli\n    return cevap\n\nwhile not vardik():\n    if tahmin(olc()) == "ince":\n        zipla()\n    else:\n        ileri()\n',
      maps: [gen(6, 11, 'C', 1), gen(23, 12, 'C', 1), gen(31, 12, 'C', 1)], par: 15, ipucu: ['fark, en_yakin değerinden küçükse yeni rekor bulunmuş demektir.', 'if fark < en_yakin: altına en_yakin = fark ve cevap = etiket yaz.'],
      cozum: 'veri = kayitlar()\n\ndef tahmin(x):\n    en_yakin = 9999\n    cevap = ""\n    for deger, etiket in veri:\n        fark = abs(x - deger)\n        if fark < en_yakin:\n            en_yakin = fark\n            cevap = etiket\n    return cevap\n\nwhile not vardik():\n    if tahmin(olc()) == "ince":\n        zipla()\n    else:\n        ileri()', cmd: ['if fark < en_yakin:\n            ', 'en_yakin = fark', 'cevap = etiket'],
    },
    {
      r: 3, ad: 'İki sensörlü model', kavram: 'İki özellik', sensor: 2, lane: 0, olcek: [1, 1, 1],
      hikaye: 'Son geçit. olc() artık iki sayı veriyor: buz kalınlığı ve önündeki şeyin yüksekliği. Kayıtlarda üç etiket var: "catlak", "kaya", "yol".',
      gorev: 'En yakın kaydı iki sayıya göre bul; çatlakta zıpla, kayada sağa geç.', basla: 'veri = kayitlar()\n\ndef tahmin(k, y):\n    en_yakin = 9999\n    cevap = ""\n    for k2, y2, etiket in veri:\n        fark = abs(k - k2)\n        if fark < en_yakin:\n            en_yakin = fark\n            cevap = etiket\n    return cevap\n\nwhile not vardik():\n    k, y = olc()\n    sonuc = tahmin(k, y)\n    if sonuc == "catlak":\n        zipla()\n    elif sonuc == "kaya":\n        saga()\n    else:\n        ileri()\n',
      maps: [gen(5, 13, 'CK', 0), gen(12, 13, 'CK', 0), gen(33, 14, 'CK', 0)], par: 19, ipucu: ['fark yalnızca kalınlığa bakıyor. Yükseklik farkını da eklemelisin.', 'fark = abs(k - k2) + abs(y - y2) * 3 gibi iki farkı topla. Yüksekliği çarpmak ona daha çok önem verir.'],
      cozum: 'veri = kayitlar()\n\ndef tahmin(k, y):\n    en_yakin = 9999\n    cevap = ""\n    for k2, y2, etiket in veri:\n        fark = abs(k - k2) + abs(y - y2) * 3\n        if fark < en_yakin:\n            en_yakin = fark\n            cevap = etiket\n    return cevap\n\nwhile not vardik():\n    k, y = olc()\n    sonuc = tahmin(k, y)\n    if sonuc == "catlak":\n        zipla()\n    elif sonuc == "kaya":\n        saga()\n    else:\n        ileri()', cmd: ['abs(y - y2)', 'print(veri)'],
    },
    {
      r: 0, ad: 'Yolun yarısı', kavram: 'Hesap yapmak',
      hikaye: 'Yolun tam yarısında kayalar var ve yolun uzunluğu her gün değişiyor. mesafe() sana toplam adımı söylüyor.',
      gorev: 'Mesafeyi 2\'ye böl, yarıya kadar git, sola geç, kalan yarıyı git.', ders: 'mesafe() bir sayı verir. Tam sayı bölmesi için // kullanılır, çünkü ileri() yarım adım atamaz.', ornek: 'yol = 14\nyari = yol // 2\nprint(yari)',
      basla: 'yol = mesafe()\nyari = yol\nileri(yari)\nsola()\nileri(yari)\n', maps: [rows('... ... ... ... ... .K. .K. ... ...'), rows('... ... ... ... ... ... ... .K. .K. .K. ... ... ...'), rows('... ... ... ... .K. ... ...')], par: 5,
      ipucu: ['yari değişkeni şu an yolun tamamı. Onu 2\'ye bölmelisin.', 'İkinci satırı yari = yol // 2 yap.'], cozum: 'yol = mesafe()\nyari = yol // 2\nileri(yari)\nsola()\nileri(yari)', cmd: ['yari = yol // 2', 'ileri(yari)', 'sola()'],
    },
    {
      r: 0, ad: 'Çatlak var mı?', kavram: 'if / else',
      hikaye: 'Yolun başında bazen çatlak oluyor, bazen olmuyor. Önce bak, sonra karar ver.',
      gorev: 'Önünde çatlak varsa zıpla, yoksa 2 adım ilerle. Sonra 3 adım daha gidip köye var.', ders: 'onumde() önündekini söyler: "bos" ya da "catlak". Cevabı == ile karşılaştır.', ornek: 'if onumde() == "kaya":\n    saga()\nelse:\n    ileri(1)',
      basla: 'if onumde() == "catlak":\n    ileri(2)\nelse:\n    ileri(2)\nileri(3)\n', maps: [rows('... .C. ... ... ... ...'), rows('... ... ... ... ... ...')], par: 5, need: [['If', 'Karar vermek için if kullanmalısın.']],
      ipucu: ['Çatlak varken ilerlemek olmaz. if\'in altındaki komut değişmeli.', 'if\'in altına ileri(2) yerine zipla() yaz.'], cozum: 'if onumde() == "catlak":\n    zipla()\nelse:\n    ileri(2)\nileri(3)', cmd: ['zipla()', 'ileri(2)', 'else:\n    '],
    },
  ];
  class Dur extends Error { constructor(kind, msg) { super(msg); this.kind = kind; } }

  /* Kodu bir haritada çalıştırır, canlandırma için olay listesi döndürür */
  function play(lv, code, vi) {
    const map = lv.maps[vi], N = map.length - 1, ev = [], out = [];
    let row = 0, lane = lv.lane ?? 1, en = lv.enerji ?? null, rests = 0, fed = new Set(), team = lv.kosum ? null : DOGS, loaded = !lv.yuk, line = 1;
    const left = new Set(); map.forEach((s, r) => [...s].forEach((c, l) => c === 'P' && left.add(r + ',' + l)));
    const total = left.size;
    const cell = (r, l) => r > N ? '.' : l < 0 || l > 2 ? 'B' : map[r][l] === 'P' && !left.has(r + ',' + l) ? '.' : map[r][l];
    const E = (t, m) => { throw new MiniPy.PyErr(t, m, line); };
    const AD = { '.': 'bos', K: 'kaya', C: 'catlak', P: 'paket', B: 'kar' };
    const push = (k, o) => ev.push(Object.assign({ k, line }, o));
    const stop = (kind, msg, o) => { push('stop', Object.assign({ kind }, o)); throw new Dur(kind, msg); };
    const none = (a, n) => { if (a.length) E('TypeError', `${n}() parantezinin içi boş olmalı.`); };
    const ready = () => {
      if (!team) stop('kosum', 'Köpekler koşuma bağlı değil. Önce kosum(takim) yazmalısın.');
      if (lv.ac && fed.size < 4) stop('ac', `${DOGS.filter(d => !fed.has(d)).join(', ')} hâlâ aç. Bütün takımı beslemeden kızak kalkmaz.`);
      if (!loaded) stop('yuk', 'Yük bilinmiyor. Yola çıkmadan önce yukle(...) ile toplamı bildir.');
    };
    const hit = (c, r, l) => {
      if (c === 'K') stop('kaya', 'Önünde kaya var! Köpekler son anda durdu.', { r, l });
      if (c === 'C') stop('catlak', 'Buzda çatlak var! Boncuk tam kenarında durdu.', { r, l });
    };
    const side = (d, n) => (...a) => {
      none(a, n); ready(); if (row >= N) return null;
      const c = cell(row, lane + d);
      if (c === 'B') stop('kar', `${d < 0 ? 'Solda' : 'Sağda'} kar yığını var, orada şerit yok.`, { r: row, l: lane + d });
      hit(c, row, lane + d); lane += d; push('yan', { row, lane, d }); return null;
    };
    const fns = {
      ileri: (...a) => {
        if (a.length > 1) E('TypeError', 'ileri() yalnızca bir sayı alır.');
        const n = a.length ? a[0] : 1;
        if (typeof n !== 'number') E('TypeError', `ileri() içine tam sayı yazmalısın${typeof n === 'string' ? '; sayıyı tırnak içine alma' : ''}.`);
        if (n < 0) E('ValueError', 'Köpekler geri geri koşamaz. 0\'dan büyük bir sayı yaz.');
        ready();
        for (let i = 0; i < n && row < N; i++) {
          if (en !== null) { if (en === 0) stop('yorgun', 'Köpeklerin enerjisi bitti, yere yattılar. Enerji 0 olunca mola() ver.'); en--; }
          hit(cell(row + 1, lane), row + 1, lane); row++; push('git', { row, lane, en });
        } return null;
      },
      sola: side(-1, 'sola'), saga: side(1, 'saga'),
      zipla: (...a) => {
        none(a, 'zipla'); ready(); if (row >= N) return null;
        if (cell(row + 1, lane) === 'K') stop('kaya', 'Kaya zıplanamayacak kadar yüksek. Yanından geçmelisin.', { r: row + 1, l: lane });
        const over = cell(row + 1, lane) === 'C', to = Math.min(N, row + 2);
        hit(cell(to, lane), to, lane);
        push('zipla', { from: row, row: to, lane, over }); row = to; return null;
      },
      al: (...a) => { none(a, 'al'); const k = row + ',' + lane; if (!left.has(k)) stop('yok', 'Burada alınacak kutu yok. Kızak kutunun olduğu sırada ve şeritte olmalı.'); left.delete(k); push('al', { row, lane, kac: total - left.size }); return null; },
      olc: (...a) => {
        none(a, 'olc'); if (!lv.sensor) E('NameError', 'olc() bu geçitte yok.');
        const c = cell(row + 1, lane), q = (row * 7 + lane * 5 + vi * 3) % 17, k = Math.round((c === 'C' ? 3 + q % 6 : 14 + q) * lv.olcek[vi]);
        push('bak', { s: `Ölçüm: ${k}`, row, lane }); return lv.sensor === 2 ? [k, c === 'K' ? 8 + q % 6 : q % 3] : k;
      },
      kayitlar: (...a) => {
        none(a, 'kayitlar'); const o = lv.olcek ? lv.olcek[vi] : 1, r = [];
        for (let i = 0; i < 6; i++) { const a1 = 3 + i, b1 = 14 + i * 3; if (lv.sensor === 2) r.push([a1, i % 3, 'catlak'], [b1, 8 + i, 'kaya'], [b1 + 1, i % 3, 'yol']); else r.push([Math.round(a1 * o), 'ince'], [Math.round(b1 * o), 'kalin']); } return r;
      },
      onumde: (...a) => { none(a, 'onumde'); if (lv.sensor) E('Sis', 'Sis yüzünden onumde() çalışmıyor. olc() kullan.'); const s = AD[cell(row + 1, lane)]; push('bak', { s, row, lane }); return s; },
      vardik: (...a) => { none(a, 'vardik'); return row >= N; },
      enerji: (...a) => { none(a, 'enerji'); return en ?? 5; },
      mola: (...a) => { none(a, 'mola'); if (en !== null) { if (++rests > 4) stop('gec', 'Dördüncü moladan sonra hava karardı. Yalnızca enerji bitince mola ver.'); en = 5; } push('mola', { en }); return null; },
      besle: (...a) => {
        if (a.length !== 1) E('TypeError', 'besle() içine bir köpeğin adını yazmalısın.');
        if (Array.isArray(a[0])) E('TypeError', 'besle() tek köpek ister, sen bütün listeyi verdin. for ile tek tek ver.');
        if (!DOGS.includes(a[0])) E('ValueError', `"${MiniPy.str(a[0])}" adında bir köpek yok. Takım: ${DOGS.join(', ')}.`);
        fed.add(a[0]); push('besle', { ad: a[0] }); return null;
      },
      kosum: (...a) => {
        const t = a[0];
        if (a.length !== 1 || !Array.isArray(t)) E('TypeError', 'kosum() içine köpeklerin listesini vermelisin.');
        const bad = t.find(d => !DOGS.includes(d)); if (bad !== undefined) E('ValueError', `"${MiniPy.str(bad)}" adında bir köpek yok.`);
        if (new Set(t).size < t.length) E('ValueError', 'Aynı köpek listede iki kez var.');
        team = [...t]; push('kosum', { t: team });
        if (t.length < 4) stop('eksik', `Takımda ${t.length} köpek var, 4 olmalı.`);
        if (lv.kosum && t[0] !== 'Boncuk') stop('lider', `En önde ${t[0]} var ve yolu bilmiyor. takim[0] Boncuk olmalı.`);
        return null;
      },
      mesafe: (...a) => { none(a, 'mesafe'); return N; },
      kargo: () => [...(lv.yuk ? lv.yuk[vi] : [])],
      yukle: (...a) => {
        if (a.length !== 1 || typeof a[0] !== 'number') E('TypeError', 'yukle() içine toplam ağırlığı sayı olarak vermelisin.' + (a[0] === null ? ' Fonksiyonun return ile bir şey döndürüyor mu?' : ''));
        const s = lv.yuk ? lv.yuk[vi].reduce((x, y) => x + y, 0) : a[0]; push('yukle', { kg: a[0] });
        if (a[0] !== s) stop('tarti', `Terazi ${s} kg gösteriyor, sen ${a[0]} kg dedin.`); loaded = true; return null;
      },
    };
    const res = { ev, out, vi, ok: false, line: 0 };
    try {
      MiniPy.run(code, {
        fns, print: t => { out.push(t); push('yaz', { t }); },
        line: (l, vars) => { if (l) line = l; ev.push({ k: 'satir', line: l, vars }); },
      });
      if (row < N) res.msg = `Program bitti ama kızak yolda kaldı. Köye ${N - row} adım daha var.`;
      else if (left.size) res.msg = `Köye vardın ama ${left.size} ilaç kutusu yolda kaldı. al() komutunu unutma.`;
      else if (lv.needOut && !(lv.needOut === 1 ? out.some(x => x.trim()) : out.some(x => x.includes(lv.needOut)))) res.msg = lv.needOut === 1 ? 'Köye vardın! Şimdi print("...") ile köylülere bir mesaj da yaz.' : 'Köye vardın! Lideri de göster: print(takim[0])';
      else {
        const seen = new Set(); MiniPy.walk(MiniPy.parse(code), n => seen.add(n.n));
        const miss = (lv.need || []).find(q => !seen.has(q[0]));
        if (miss) res.msg = 'Yol doğru ama görev tamam değil. ' + miss[1]; else res.ok = true;
      }
    } catch (e) {
      res.msg = e.message; res.line = e.line || line;
      if (e instanceof Dur) res.kind = e.kind;
      else if (e instanceof MiniPy.PyErr) { res.py = e.type; if (e.type === 'SonsuzDöngü') ev.length = Math.min(ev.length, 60); }
      else { res.py = 'Hata'; res.msg = 'Beklenmedik bir şey oldu: ' + e.message; }
    }
    return res;
  }
  /* Kod bütün yollarda çalışmalı; ilk takılan yol gösterilir */
  function judge(lv, code) {
    const all = lv.maps.map((_, i) => play(lv, code, i)), bad = all.find(r => !r.ok);
    return bad || all[Math.floor(Math.random() * all.length)];
  }
  const countLines = c => c.split('\n').filter(l => l.trim() && !l.trim().startsWith('#')).length;
  Object.assign(root, { PK: { DOGS, REGIONS, LEVELS, judge, play, countLines } });
})(typeof window === 'undefined' ? globalThis : window);
