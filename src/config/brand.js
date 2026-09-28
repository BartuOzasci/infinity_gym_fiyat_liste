/**
 * Marka bilgileri — infinity_gym_website reposundan alınmıştır.
 * Bu dosya hem tarayıcıda hem de vite.config.js içinde (Node) kullanılır,
 * bu yüzden yalnızca sade sabitler içerir.
 */
export const BRAND = Object.freeze({
  name: 'Infinity Gym',
  appName: 'Infinity Gym · Fiyat Rehberi',
  shortName: 'Infinity Fiyat',
  description: 'Infinity Gym üyelik paketleri için indirimli fiyat rehberi.',
  branches: ['Capella', 'Anadolu', 'Kampüs'],
  colors: Object.freeze({
    brand: '#6ab63a',
    ink: '#0c0d0c',
  }),
  /** public/ klasörüne göre yollar */
  assets: Object.freeze({
    logo: 'brand/logo-white.webp',
    mark: 'brand/mark.webp',
  }),
});
