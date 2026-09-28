/**
 * Uygulamanın tüm adresleri tek yerde tanımlanır.
 * ROUTES router'a verilir, `paths` ise link üretmek için kullanılır.
 */
export const ROUTES = Object.freeze([
  { name: 'packages', path: '/' },
  { name: 'plans', path: '/paket/:packageId' },
  { name: 'discounts', path: '/paket/:packageId/:months/:rate?' },
  { name: 'table', path: '/tablo/:rate?' },
]);

export const paths = Object.freeze({
  home: () => '/',
  package: (packageId) => `/paket/${packageId}`,
  plan: (packageId, months, rate) =>
    rate ? `/paket/${packageId}/${months}/${rate}` : `/paket/${packageId}/${months}`,
  table: (rate) => (rate ? `/tablo/${rate}` : '/tablo'),
});

/** Router yolunu <a href> değerine çevirir */
export const href = (path) => `#${path}`;
