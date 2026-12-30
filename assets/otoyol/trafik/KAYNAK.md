# Trafik araçlarının kaynağı

Modeller Sketchfab yayınlarıdır, dosyalar Objaverse 1.0 (HuggingFace, allenai/objaverse) üzerinden alındı. Hepsinin lisansı 28 Aralık 2026'da Sketchfab kaydından denetlendi. CC BY 4.0: yapanın adı ve bağlantı verilir, değişiklik belirtilir (https://creativecommons.org/licenses/by/4.0/).

| Dosya | Tür | Modelin adı | Yapan | Lisans | Bağlantı |
|---|---|---|---|---|---|
| sedan | Otomobil | Kiri '10 - Low poly model | [Daniel Zhabotinsky](https://sketchfab.com/DanielZhabotinsky) | CC Attribution | https://sketchfab.com/3d-models/kiri-10-low-poly-model-7fd6e15785fa4aa9bfd6e31eb7c97ba6 |
| logan (taksi de bu) | Otomobil, taksi | Dacia Logan Low Poly | [solid3DDD](https://sketchfab.com/solid3ddd) | CC Attribution | https://sketchfab.com/3d-models/dacia-logan-low-poly-aedc2d2f43fb40639d17b77f3f5c8d47 |
| passat | Otomobil | Volkswagen Passat | [I3D](https://sketchfab.com/I3D99) | CC Attribution | https://sketchfab.com/3d-models/volkswagen-passat-480c0793f02b43d78b0d0c4a0eb6acb6 |
| hatch | Hatchback | Ace '11 - Low Poly model | [Daniel Zhabotinsky](https://sketchfab.com/DanielZhabotinsky) | CC Attribution | https://sketchfab.com/3d-models/ace-11-low-poly-model-055ff8a21b8d4d279debca089e2fafcd |
| mazda | Hatchback | Mazda 3 Hatchback vector | [Antonis_zks](https://sketchfab.com/Antonis_zks) | CC Attribution | https://sketchfab.com/3d-models/mazda-3-hatchback-vector-4a169a5dec9f4407a47aa9b74f6bf5e4 |
| station | Station | Audi A4 B5.5 Avant | [Tomaso](https://sketchfab.com/Tomasoo) | CC Attribution | https://sketchfab.com/3d-models/audi-a4-b55-avant-2f6aea1435bd4ad093146c019c8e0fb6 |
| suv | SUV | Dacia Duster Low Poly | [solid3DDD](https://sketchfab.com/solid3ddd) | CC Attribution | https://sketchfab.com/3d-models/dacia-duster-low-poly-ea275644cd634593b6a97eacf0ede405 |
| cuv | SUV | 2015 Hyundai Tucson | [razor24](https://sketchfab.com/razor24) | CC Attribution | https://sketchfab.com/3d-models/2015-hyundai-tucson-7674a3bd168a451daf73fc0a33d39589 |
| elektrikli | Otomobil | Tesla M3 model | [wintrez](https://sketchfab.com/wintrez) | CC Attribution | https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705 |
| bmw | Otomobil | BMW 320i E90 Low Polly | [rifdanzz](https://sketchfab.com/rifdanzz) | CC Attribution | https://sketchfab.com/3d-models/bmw-320i-e90-low-polly-28f0bc2f0083417a8e521150529034d6 |
| panelvan | Panelvan | 2014 Fiat Ducato | [razor24](https://sketchfab.com/razor24) | CC Attribution | https://sketchfab.com/3d-models/2014-fiat-ducato-8a651ad182414bb0a8b6c6d8d5bd7c01 |
| kamyonet | Kamyonet | LCT 3000 '07- Low poly model | [Daniel Zhabotinsky](https://sketchfab.com/DanielZhabotinsky) | CC Attribution | https://sketchfab.com/3d-models/lct-3000-07-low-poly-model-3be03b6a43aa41898c9ca806b8787052 |
| otobus | Otobüs | Indonesia Ecolin Bus | [Aditya Voxel](https://sketchfab.com/Adityakm) | CC Attribution | https://sketchfab.com/3d-models/indonesia-ecolin-bus-08d4c1b35f82404e9f6b50e970baadb9 |
| tir, tanker (çekici) | Tır | Scania truck | [PAndras](https://sketchfab.com/PusztaiAndras) | CC Attribution | https://sketchfab.com/3d-models/scania-truck-59889032d0ad457c81d7e058c79eedf8 |
| tir (dorse) | Tır | Truck Trailer | [cmitche1](https://sketchfab.com/cmitche1) | CC Attribution | https://sketchfab.com/3d-models/truck-trailer-cd9a5677626f4b648a4a3b1e0d9ca5b9 |
| tanker (dorse) | Tır | Gas Tanker | [Unknown Canadian](https://sketchfab.com/Unknown_Canadian) | CC Attribution | https://sketchfab.com/3d-models/gas-tanker-055c6431cdaa440f85e2ac588c4a5ea8 |

Yapılan değişiklikler: gerçek ölçüye getirildi, iç mekân ve dışarıdan görünmeyen yüzler silindi, camlar koyulaştırıldı, sadeleştirildi (yakın, orta, uzak üç kopya), renk ve gölge tek atlasa pişirildi, boya rengi değişebilir yapıldı, uydurma Türk plakaları takıldı. Logan'a taksi levhası, dorselere stop lambası eklendi.

- `ad.glb`: L0, L1, L2 ağları (meshopt). Köşe bilgisi `_sinif` (0 boya, 1 cam, 2 mat, 3 metal, 4 lastik, 5 jant, 6 lamba, 7 plaka, 8 levha) ve `_teker` (tekerin merkezi).
- `ad.webp`: renk. `ad_m.webp`: kırmızı pişmiş gölge, yeşil boya maskesi, mavi dorse maskesi.
- `trafik.json`: boy, en, yükseklik ve lambaların yeri.
- Sesler: yeni dosya yok; `assets/ses/yol.ogg` kaydından çalışırken süzülür.

- `m3`: oyuncuların kendi arabası, uzaktan görünen hafif kopya. Kaynağı `assets/otoyol/m3.glb` (aynı klasörün KAYNAK dosyasına bak).

## JDM ve lüks araçlar

# JDM trafik araçları: KAYNAK.md tablosuna eklenecek satırlar

Dosyalar Objaverse 1.0 (HuggingFace, allenai/objaverse) üzerinden alındı. Lisanslar 29 Aralık 2026'da Sketchfab kaydından denetlendi, hepsi CC BY 4.0.

| Dosya | Tür | Modelin adı | Yapan | Lisans | Bağlantı |
|---|---|---|---|---|---|
| mark2 | Toyota Mark II (JZX90 görünümü) | Toyota Cresta | [Kajb](https://sketchfab.com/KajbDrift) | CC Attribution | https://sketchfab.com/3d-models/toyota-cresta-72ef8420a6314e12a4d106e1bf28c6bc |
| s14 | Nissan Silvia S14 | Nissan 200SX Silvia S14 | [Lexyc16](https://sketchfab.com/Lexyc16) | CC Attribution | https://sketchfab.com/3d-models/nissan-200sx-silvia-s14-f2a917a924734a89a020e7f970e55e7c |
| r34 | Nissan Skyline GT-R R34 | Nissan Skyline | [soujagah](https://sketchfab.com/soujagah) | CC Attribution | https://sketchfab.com/3d-models/nissan-skyline-aeed89c97d8e4c95b115875064aaa1fd |
| s15 | Nissan Silvia S15 | Nissan Silvia S15 Custom | [Socksthecat](https://sketchfab.com/Socksthecat) | CC Attribution | https://sketchfab.com/3d-models/nissan-silvia-s15-custom-2c3481e502c24d818d23a5eb2be8dac9 |
| s180 | Nissan 180SX | Nissan 180sx [FREE] | [autoNgraphic](https://sketchfab.com/autoNgraphic) | CC Attribution | https://sketchfab.com/3d-models/nissan-180sx-free-b37cea6e8a864a2aa602934ddb0e6ff0 |

Yapılan değişiklikler: gerçek ölçüye getirildi, iç mekân ve görünmeyen yüzler silindi, sadeleştirildi (üç kopya), boya tek renge indirildi (kaplama deseni atıldı), renk ve gölge atlasa pişirildi, tekerler yeniden modellendi, uydurma Türk plakası takıldı.

- `mark2`: gövde Toyota Cresta JZX100 (Mark II'nin kardeşi). JZX90 biçimi boydan boya stop bandı, büyük siyah kanat, dudak, marşpiyel, arka etek ve egzoz eklendi.
- `s14`: tampon dudağı, marşpiyel, arka etek ve yüksek kanat eklendi, özgün alçak rüzgârlık söküldü. Yapanı modeli Sketchfab'da "noai" etiketiyle işaretlemiş.
- `r34`: özgün kanat yerine büyük kanat, dudak ve marşpiyel eklendi.
- `s15`: özgün geniş gövde takımı korundu; karbon kanat, bölücü ve kanatçıklar söküldü, yerine gövde renginde alçak kanat, tavan rüzgârlığı, dudak, marşpiyel, etek, yan ayna ve çift egzoz eklendi.
- `s180`: aynı yapan, kardeş modelinde bazı parçaların kendisine ait olmadığını yazmış. Kaplama deseni atıldı; kafes ayaklı büyük kanat, sinyal ve çift egzoz eklendi.

### Desenler (kaplama.webp)

**r34**: çizim kodla (desen/r34/ciz.py). Toyo Tires logosu Wikimedia Commons, kamu malı (Toyo Tire logo.svg); öbür yazılar Windows yazı tipleriyle.

# supra.png kaynak notu
- Bütün kıvrımlar bu iş için sıfırdan çizildi (fırça hareketleri `desen/supra/desen.py` içinde, Hobby eğrisi + değişken kalınlık). Dış çizim, logo ya da yazı tipi kullanılmadı.
- Örnek fotoğraf (53.jpg) yalnız yerleşim ve oran ölçmek için bakıldı; ondan piksel alınmadı.

**s15**: çizim kodla (desen/s15/ciz.py). Yazı tipleri: Dela Gothic One, Yuji Boku, Pacifico (OFL) ve Windows yazı tipleri.

**a90**: çizim kodla (desen/a90/ciz.py). Yazı tipleri: Dela Gothic One, Pacifico (OFL) ve Windows yazı tipleri.

# mark2 deseni: kaynaklar

Çizimin tamamı bu iş için kodla çizildi (zemin akışı, erimiş ağ, kristal dikenler, tilki maskesi, yele, su, kiraz çiçekleri, cam çıkartması). Örnek fotoğraftan parça alınmadı.

| Ne | Ad | Yapan | Lisans | Adres |
|---|---|---|---|---|
| Kapı, kaput ve tavandaki ince kıvrım süsü | decorative vine | Openclipart kullanıcısı (kayıt 216893) | CC0 1.0 | https://openclipart.org/detail/216893 |
| Yazı tipi (cam yazısı) | Dela Gothic One | artakana | SIL OFL 1.1 | https://fonts.google.com/specimen/Dela+Gothic+One |
| Yazı tipi (cam üst satırı) | Krona One | Yvonne Schüttler | SIL OFL 1.1 | https://fonts.google.com/specimen/Krona+One |
| Yazı tipi (küçük çıkartma) | Pacifico | Vernon Adams ve katkıcılar | SIL OFL 1.1 | https://fonts.google.com/specimen/Pacifico |
| Yazı tipi (Japonca küçük yazı) | Mochiy Pop One | FONTDASU | SIL OFL 1.1 | https://fonts.google.com/specimen/Mochiy+Pop+One |

"HANABIRA STICKERS", "NIGHT ROAD xx" ve "Hanami" uydurma adlardır.

**s14**: karakter ve çiçekler özgün, kodla çizildi (desen/s14/kiz.py, ciz.py). ADVAN ve YouTube logoları Wikimedia Commons (kamu malı). Yazı tipleri: Dela Gothic One, Pacifico (OFL).

**camaro**: kiraz dalı, güneş ve ışınlar kodla (desen/camaro/ciz.py). Dalga: Katsushika Hokusai, "Kanagawa'nın Büyük Dalgası" (kamu malı, Wikimedia Commons). Yazı tipi: Yuji Mai (OFL).

**challenger**: boya sıçraması kodla üretildi (desen/challenger/ciz.py).

**gt3rs**: ejderha Utagawa Kuniyoshi, "Ryugu Tamatori-hime no Zu" (kamu malı) ve "Dragon 2" (kamu malı); küçük ejderha "Imperial standard of the Qing Emperor.svg", Sodacan (kamu malı). Hepsi Wikimedia Commons. Bulut ve dalga kodla (desen/gt3rs/ciz.py).

# gt3 deseni kaynakları

Çizim: `desen/gt3/ciz.py` (kendi betiğim). Örnek fotoğraf (63) yalnız bakmak için kullanıldı, içinden parça alınmadı.

| Kaynak | Yapan | Lisans | Adres | Ne için |
|---|---|---|---|---|
| Great Wave off Kanagawa2.jpg (Kanagawa'nın Büyük Dalgası, 8242 x 5640 tarama) | Katsushika Hokusai (1831), sonraki baskı | Kamu malı (Wikimedia Commons kaydı: Public domain) | https://commons.wikimedia.org/wiki/File:Great_Wave_off_Kanagawa2.jpg | Yanlar, tavan, arka, kaput, kanat. Beş tona ayrıldı, gökyüzü saydam yapıldı, ince çizgiler kalınlaştırıldı, kayıklar açık maviye çevrildi, başlık kutusu ve imza çıkarıldı |
| M PLUS 1p ExtraBold | The M+ FONTS Project | SIL Open Font License 1.1 | https://github.com/google/fonts/tree/main/ofl/mplus1p | Ön camdaki "ナイト・ドライブ" yazısı |

Tamponun sol köşesindeki fırça darbeleri elle (betikle) çizildi.

**s180**: çizim kodla, hayaletler özgün (desen/s180/ciz.py). Yazı tipleri: Dela Gothic One, Yuji Mai, Yuji Boku, Pacifico (OFL) ve Windows yazı tipleri.

**aventador**: barok süsler kodla çizildi (desen/aventador/sus.py, ortak/barok.py).
