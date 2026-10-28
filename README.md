# Infinity Gym · Fiyat Rehberi

Infinity Gym üyelik paketlerinin **indirimli fiyatlarını** (%10 – %70) saniyeler içinde gösteren,
telefona kurulabilen (PWA) ve internetsiz de çalışan bir web uygulaması.

Fiyatlar salonun **"Üyelik Paketleri"** kartından ([fiyat.jpeg](fiyat.jpeg)) aktarılmıştır.
Renkler, yazı tipleri ve logo [`infinity_gym_website`](https://github.com/BartuOzasci/infinity_gym_website)
reposundan alınmıştır (o repoda hiçbir değişiklik yapılmamıştır).

---

## Özellikler

| | |
| --- | --- |
| **3 adımlı akış** | Paket → Süre → İndirim oranı. Her adım kendi adresine sahiptir, geri tuşu çalışır. |
| **İndirim merdiveni** | Seçilen süre için %10, %15, %20, %25, %30, %35, %40, %45, %50, %55, %60, %65, %70 fiyatları alt alta. Bir orana dokununca aylık tutar, kazanç, hizmet bedeli ve toplam açılır. |
| **Teklifi kopyala** | Seçili teklifi WhatsApp'a yapıştırılabilecek metin olarak panoya kopyalar. |
| **Fiyat tablosu** | Tüm paketler × tüm süreler tek tabloda; oran seçince tablo anında güncellenir. Telefonda (768 px altı) paket adı fiyatların üstüne geçer ve 5 süre ekrana sığar, yatay kaydırma olmaz; süre başlığı kaydırırken üstte sabit kalır. |
| **Giriş animasyonu** | "Başla"ya basınca logo döner, yeşil bir daire ekranı kaplar ve uygulama ortadan açılarak belirir (≈ 1 sn). Oturum başına bir kez gösterilir. |
| **PWA** | Ana ekrana eklenebilir, uygulama ikonu Infinity Gym logosudur, ilk açılıştan sonra internetsiz çalışır, yeni sürüm otomatik güncellenir. |
| **Erişilebilirlik** | Klavye ile gezilebilir, "hareketi azalt" tercihine uyar, Türkçe büyük harf kuralları doğru uygulanır (İngilizce paket adları hariç: "INFINITY"). |

## Teknolojiler

- **Vite 8** — geliştirme sunucusu ve derleme
- **Tailwind CSS 4** — tüm arayüz (`@tailwindcss/vite`)
- **Bootstrap Icons** — ikonlar
- **vite-plugin-pwa** (Workbox) — service worker ve manifest
- **Oswald + Inter** (Fontsource) — sitedeki yazı tipleri, uygulamayla birlikte paketlenir
- **Vanilla JavaScript (ES2022+)** — ES modülleri, sınıf özel alanları (`#`), `async/await`,
  optional chaining, Web Animations API. Çerçeve (React vb.) kullanılmadı.

## Kurulum

Gereksinim: **Node.js 20+**

```bash
npm install
```

```bash
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır.

### Diğer komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run build` | `dist/` klasörüne üretim derlemesi (service worker dahil) |
| `npm run preview` | Derlenmiş sürümü yerelde sunar — PWA / çevrimdışı testi için |
| `npm run icons` | Logodan PWA ikonlarını yeniden üretir (Python 3 + Pillow gerekir) |

## Yayına alma

`npm run build` sonrası oluşan **`dist/`** klasörü herhangi bir statik hosting'e yüklenebilir
(Netlify, Vercel, GitHub Pages, cPanel…). Uygulama göreli yol (`base: './'`) ve hash tabanlı
adresler (`#/paket/...`) kullandığı için alt klasörde de çalışır ve ek sunucu ayarı gerekmez.

> PWA'nın kurulabilmesi ve çevrimdışı çalışması için site **HTTPS** üzerinden sunulmalıdır
> (`localhost` istisnadır).

### Telefona kurma

- **Android / Chrome:** Menü → *Ana ekrana ekle* / *Uygulamayı yükle*
- **iPhone / Safari:** Paylaş → *Ana Ekrana Ekle*

---

## Proje yapısı

```
infinity_fiyat/
├── index.html                  # Tek HTML sayfası (%…% alanları brand.js'ten dolar)
├── vite.config.js              # Vite + Tailwind + PWA manifest ayarları
├── fiyat.jpeg                  # Kaynak fiyat kartı
├── public/
│   ├── brand/                  # Logo (beyaz), kettlebell işareti, favicon
│   ├── icons/                  # PWA / Apple ikonları (scripts/generate_icons.py üretir)
│   └── favicon.ico
├── scripts/
│   └── generate_icons.py       # Logodan ikon üretimi
└── src/
    ├── main.js                 # Giriş noktası: stiller → giriş ekranı → uygulama → service worker
    ├── app.js                  # Uygulama kabuğu: router'ı dinler, görünümü çizer, tıklamaları dağıtır
    │
    ├── config/                 # ⚙️  Tek yerden yönetilen ayarlar
    │   ├── app.config.js       #     İndirim oranları, hizmet bedeli, dil, giriş ekranı ayarı
    │   ├── brand.js            #     Marka adı, renkleri, logo yolları (vite.config.js de kullanır)
    │   ├── routes.js           #     Tüm adresler + link üreticiler (paths)
    │   └── theme.js            #     Paket renk tonları (yeşil / beyaz)
    │
    ├── data/
    │   └── packages.js         # 📋 Paketler ve liste fiyatları — FİYAT GÜNCELLEMESİ BURADAN
    │
    ├── core/                   # Çerçeve niteliğindeki küçük altyapı
    │   ├── dom.js              #     Güvenli html`` şablonu, cx(), delegate(), patchSlot(), rise()
    │   └── router.js           #     Hash router (parametreli / isteğe bağlı parametreli yollar)
    │
    ├── services/               # İş mantığı — DOM'dan bağımsız, saf fonksiyonlar
    │   ├── catalog.js          #     Paket / plan sorguları (findPackage, bestValuePlan…)
    │   ├── pricing.js          #     İndirim, aylık tutar, teklif hesabı (createQuote)
    │   └── quote-text.js       #     Kopyalanacak teklif metni
    │
    ├── utils/                  # Genel yardımcılar
    │   ├── format.js           #     10000 → "10.000 ₺", 30 → "%30", 6 → "6 Ay"
    │   ├── clipboard.js        #     Panoya kopyalama (yedek yöntemli)
    │   ├── motion.js           #     Animasyon yardımcıları, hareket azaltma kontrolü
    │   ├── storage.js          #     Güvenli sessionStorage
    │   └── assets.js           #     public/ dosya yolları
    │
    ├── components/             # 🧩 Yeniden kullanılabilir arayüz parçaları (HTML döndüren fonksiyonlar)
    │   ├── app-shell.js · app-header.js · app-footer.js
    │   ├── package-card.js · package-hero.js · package-details.js
    │   ├── plan-card.js · duration-switch.js · discount-ladder.js
    │   ├── price-table.js · rate-chips.js
    │   └── breadcrumb.js · page-heading.js · steps.js · notice.js · icon.js · toast.js
    │
    ├── views/                  # 📄 Sayfalar — her route için bir görünüm
    │   ├── index.js            #     route adı → görünüm eşlemesi
    │   ├── packages-view.js    #     1. adım: paket seçimi
    │   ├── plans-view.js       #     2. adım: süre seçimi
    │   ├── discounts-view.js   #     3. adım: indirimli fiyatlar
    │   ├── table-view.js       #     Fiyat tablosu
    │   └── not-found-view.js
    │
    ├── features/               # Bağımsız özellikler
    │   ├── intro/              #     Giriş ekranı (şablon + animasyon)
    │   └── pwa/                #     Service worker kaydı
    │
    └── styles/
        ├── main.css            # Stil giriş noktası (sırayla diğerlerini içe aktarır)
        ├── theme.css           # 🎨 Marka renkleri / yazı tipleri (Tailwind @theme tokenları)
        ├── base.css            # Temel öğe stilleri + arka plan ışıması
        ├── components.css      # Tekrarlanan sınıf grupları (.card-link, .chip, .btn-brand…)
        ├── animations.css      # Tüm keyframe'ler + giriş ekranı stilleri
        └── fonts.css           # Oswald + Inter (yalnızca latin + Türkçe karakterler)
```

### Katmanlar ve veri akışı

```
data/packages.js ──► services/ (catalog, pricing) ──► components/ ──► views/ ──► app.js ──► DOM
                                   ▲                                              ▲
                 config/ (oranlar, hizmet bedeli, marka, route'lar) ───────────────┘
```

- **Veri** sadece `data/` içindedir; görünümler ona doğrudan değil `services/catalog.js` üzerinden erişir.
- **Hesaplar** sadece `services/pricing.js` içindedir; hiçbir bileşen kendi başına indirim hesaplamaz.
- **Biçimlendirme** (₺, %, "Ay") sadece `utils/format.js` içindedir.
- **Ortak ayarlar** sadece `config/` içindedir.
- **Bileşenler** saf fonksiyonlardır: veri alır, HTML döndürür. İçeriye gömülen her değer
  `core/dom.js` içindeki `html` etiketli şablonu tarafından otomatik kaçışlanır.
- **Görünümler** `render / key / update / title / actions` arayüzünü uygular. Aynı sayfada süre
  ya da oran değişince sayfa baştan çizilmez; `update()` yalnızca `data-slot` alanlarını yeniler.

---

## Sık yapılan değişiklikler

### Fiyat güncellemek

[`src/data/packages.js`](src/data/packages.js) içinde ilgili paketin `plans({...})` satırını değiştirin:

```js
plans({ 1: 10000, 3: 20000, 6: 30000, 9: 35000, 12: 40000 }),
```

Satışta olmayan süre için `null` yazın (kartta "-" olanlar gibi). Başka hiçbir dosyaya dokunmaya gerek yoktur.

### Yeni paket eklemek

Aynı dosyada `PACKAGES` listesine yeni bir nesne ekleyin. Kullanılabilir alanlar:

| Alan | Açıklama |
| --- | --- |
| `id` | Adreste görünen kısa ad (`/paket/<id>`) |
| `name`, `tagline` | Paket adı ve kısa açıklama |
| `nameLang` | Ad İngilizce ise `'en'` (büyük harfte "İ" sorunu olmasın diye) |
| `icon` | [Bootstrap Icons](https://icons.getbootstrap.com/) adı, ör. `'gem'` |
| `tone` | `'brand'` (yeşil) veya `'mono'` (beyaz) |
| `schedule` | `[{ day, hours }]` — `hours: null` → "Kullanım yok" |
| `classes`, `perks`, `notes` | Ders listesi, ayrıcalıklar, uyarı notları (isteğe bağlı) |
| `plans` | `plans({ ay: fiyat })` — ek bilgi için ikinci parametre: `{ 1: { sessions: 12 } }` |

### İndirim oranlarını veya hizmet bedelini değiştirmek

[`src/config/app.config.js`](src/config/app.config.js):

```js
discountRates: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70],
serviceFee: 1000,
```

Merdiven, tablo, kartlar ve kopyalanan metin otomatik olarak güncellenir.

### Renkleri değiştirmek

[`src/styles/theme.css`](src/styles/theme.css) içindeki `--color-*` tokenlarını değiştirin; Tailwind
tüm `bg-brand`, `text-brand-bright`… sınıflarını buna göre üretir. Tarayıcı/PWA tema rengi için
[`src/config/brand.js`](src/config/brand.js) içindeki `colors` alanını da güncelleyin.

### Logoyu / ikonları değiştirmek

1. Yeni beyaz logoyu `public/brand/logo-white.webp` olarak kaydedin (solda işaret, sağda yazı).
2. `npm run icons` çalıştırın — işaret otomatik kesilir ve tüm PWA ikonları yeniden üretilir.

### Giriş ekranını her açılışta göstermek

[`src/config/app.config.js`](src/config/app.config.js) → `INTRO.oncePerSession: false`.

---

## Notlar

- **Infinity X:** Kartta *"Ek indirimler bu pakette geçerli değildir"* yazıyor. Uygulama yine de
  bu paketin indirimli fiyatlarını hesaplar, ancak paket ve indirim ekranlarında bu uyarıyı gösterir.
- **Hizmet bedeli** indirime dahil edilmez; toplam = indirimli fiyat + 1.000 ₺.
- İndirimli fiyatlar yuvarlanmaz; karttaki tüm fiyatlar 500'ün katı olduğundan sonuçlar zaten tam sayıdır.
