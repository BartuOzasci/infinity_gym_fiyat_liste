/**
 * Giriş noktası: stilleri yükler, giriş ekranını oynatır ve uygulamayı başlatır.
 */
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './styles/main.css';

import { createApp } from './app.js';
import { qs } from './core/dom.js';
import { createIntro } from './features/intro/intro.js';
import { registerServiceWorker } from './features/pwa/register-sw.js';

const appRoot = qs('#app');
const app = createApp(appRoot);
const intro = createIntro(qs('#intro'));

const boot = async () => {
  if (!intro.shouldShow()) {
    app.start();
    return;
  }
  await intro.show();
  app.start();
  await intro.hide(appRoot);
};

const booted = boot();

// Service worker giriş ekranını beklemeden kaydolur; bildirim ise giriş bittikten sonra gösterilir
registerServiceWorker({
  onOfflineReady: () => booted.then(() => app.notify('Uygulama çevrimdışı kullanıma hazır', 'info')),
});
