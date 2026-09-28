/**
 * Service worker kaydı (vite-plugin-pwa). Uygulama ilk açılışta tüm
 * dosyaları önbelleğe alır, sonrasında internet olmadan da çalışır.
 * Yeni sürüm yayınlandığında arka planda otomatik güncellenir.
 */
import { registerSW } from 'virtual:pwa-register';

export const registerServiceWorker = ({ onOfflineReady } = {}) => {
  if (!('serviceWorker' in navigator)) return;
  registerSW({ immediate: true, onOfflineReady });
};
