/**
 * Üyelik paketleri — "Üyelik Paketleri" fiyat kartından (fiyat.jpeg) aktarılmıştır.
 * Fiyatlar liste fiyatıdır (TL). `null` fiyat, kartta "-" olarak geçen yani
 * satışta olmayan süreyi ifade eder.
 *
 * `nameLang: 'en'` → İngilizce paket adları büyük harfe çevrilirken Türkçe
 * kurala takılmasın diye ("INFİNİTY" yerine "INFINITY").
 */

/** { ay: fiyat } nesnesini sıralı plan listesine çevirir */
const plans = (priceByMonths, extra = {}) =>
  Object.entries(priceByMonths).map(([months, price]) => ({
    months: Number(months),
    price,
    ...extra[months],
  }));

const CLOSED = null; // "Kullanım yok"

const FULL_ACCESS = [
  { day: 'Hafta içi', hours: '08.00 – 23.00' },
  { day: 'Cumartesi', hours: '10.00 – 21.00' },
  { day: 'Pazar', hours: '10.00 – 21.00' },
];

export const PACKAGES = Object.freeze([
  {
    id: 'infinity-x',
    name: 'Infinity X',
    nameLang: 'en',
    tagline: '3 şubemizde geçerli premium üyelik',
    icon: 'gem',
    tone: 'brand',
    perks: ['Capella · Anadolu · Kampüs şubelerinde geçerli'],
    notes: [{ type: 'alert', text: 'Kart notu: Ek indirimler bu pakette geçerli değildir.' }],
    plans: plans({ 1: null, 3: null, 6: 35000, 9: 40000, 12: 45000 }),
  },
  {
    id: 'infinity-plus',
    name: 'Infinity+',
    nameLang: 'en',
    tagline: 'Tam erişim + tüm grup dersleri',
    icon: 'lightning-charge',
    tone: 'brand',
    schedule: FULL_ACCESS,
    perks: ['Tüm grup derslerimize ücretsiz katılım'],
    plans: plans({ 1: 10000, 3: 20000, 6: 30000, 9: 35000, 12: 40000 }),
  },
  {
    id: 'sinirsiz',
    name: 'Sınırsız',
    tagline: 'Haftanın her günü tam erişim',
    icon: 'infinity',
    tone: 'mono',
    schedule: FULL_ACCESS,
    plans: plans({ 1: 8000, 3: 15000, 6: 22000, 9: 26000, 12: 32000 }),
  },
  {
    id: 'sabah',
    name: 'Sabah',
    tagline: 'Hafta içi 08.00 – 16.00 arası',
    icon: 'sunrise',
    tone: 'brand',
    schedule: [
      { day: 'Hafta içi', hours: '08.00 – 16.00' },
      { day: 'Cumartesi', hours: CLOSED },
      { day: 'Pazar', hours: CLOSED },
    ],
    plans: plans({ 1: 7000, 3: 13000, 6: 20000, 9: 24000, 12: 30000 }),
  },
  {
    id: 'aksam',
    name: 'Akşam',
    tagline: 'Hafta içi 16.00 – 23.00 arası',
    icon: 'moon-stars',
    tone: 'mono',
    schedule: [
      { day: 'Hafta içi', hours: '16.00 – 23.00' },
      { day: 'Cumartesi', hours: CLOSED },
      { day: 'Pazar', hours: CLOSED },
    ],
    plans: plans({ 1: 7500, 3: 14000, 6: 21000, 9: 25000, 12: 31000 }),
  },
  {
    id: 'grup-dersleri',
    name: 'Grup Dersleri',
    tagline: '8 farklı grup dersi',
    icon: 'people',
    tone: 'brand',
    classes: ['Pilates', 'Zumba', 'Crunch', 'Hit Cardio', 'Core Workout', 'Bootcamp', 'Stretching', 'Total Body'],
    plans: plans({ 1: 7500, 3: 14000, 6: 21000, 9: 25000, 12: 31000 }),
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    nameLang: 'en',
    tagline: 'Birebir antrenman · 12 ders',
    icon: 'person-arms-up',
    tone: 'mono',
    classes: ['Fitness', 'CrossFit', 'Functional Training', 'Pilates', 'Boks', 'Kick Boks'],
    plans: plans({ 1: 20000 }, { 1: { sessions: 12 } }),
  },
]);
