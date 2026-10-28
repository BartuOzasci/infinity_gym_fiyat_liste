/**
 * Uygulama genelindeki ayarlar. Fiyat mantığını veya arayüzü değiştirmek için
 * önce buraya bakın — diğer modüller bu değerleri buradan okur.
 */
export const PRICING = Object.freeze({
  /** Gösterilecek indirim oranları (%) */
  discountRates: Object.freeze([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]),
  /** Kartta yazan: "Tüm üyeliklerde 1.000₺ hizmet bedeli alınmaktadır." */
  serviceFee: 1000,
});

export const LOCALE = Object.freeze({
  language: 'tr-TR',
  currencySymbol: '₺',
});

export const INTRO = Object.freeze({
  /** true: giriş ekranı her oturumda bir kez gösterilir (sayfa yenilemede tekrar çıkmaz) */
  oncePerSession: true,
  storageKey: 'infinity-fiyat:intro-seen',
});
