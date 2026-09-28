/**
 * Giriş ekranı. Akış (toplam ≈ 1 sn):
 *   1. "Başla"ya basılır → logo döner ve büyür, yazılar kaybolur
 *   2. Butonun olduğu noktadan yeşil bir daire tüm ekranı kaplar   → show() biter
 *   3. Uygulama yeşilin üstünde, ekranın ortasından açılan bir daireyle belirir → hide() biter
 *
 * Kullanım:
 *   const intro = createIntro(host);
 *   if (intro.shouldShow()) { await intro.show(); app.start(); await intro.hide(appRoot); }
 */
import { INTRO } from '../../config/app.config.js';
import { qs } from '../../core/dom.js';
import { EASE, animate, prefersReducedMotion } from '../../utils/motion.js';
import { sessionStore } from '../../utils/storage.js';
import { IntroTemplate } from './intro.template.js';

const TIMING = Object.freeze({
  emblem: 620,
  copyOut: 260,
  wipeDelay: 120,
  wipe: 480,
  reveal: 460,
});

/** Nokta ile ekranın en uzak köşesi arasındaki mesafe */
const coverRadius = (x, y) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

const centerOf = (element) => {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

const playCover = (overlay, { x, y }) => {
  const radius = coverRadius(x, y);
  return Promise.all([
    animate(
      qs('[data-intro-emblem]', overlay),
      [
        { transform: 'scale(1) rotate(0deg)' },
        { transform: 'scale(0.88) rotate(-12deg)', offset: 0.22 },
        { transform: 'scale(1.3) rotate(360deg)' },
      ],
      { duration: TIMING.emblem, easing: EASE.inOut },
    ),
    animate(
      qs('[data-intro-copy]', overlay),
      [{ opacity: 1 }, { opacity: 0, transform: 'translateY(18px)' }],
      { duration: TIMING.copyOut, easing: EASE.in },
    ),
    animate(
      qs('[data-intro-wipe]', overlay),
      [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radius}px at ${x}px ${y}px)` }],
      { duration: TIMING.wipe, delay: TIMING.wipeDelay, easing: EASE.inOut },
    ),
  ]);
};

const playReveal = async (appRoot) => {
  const y = innerHeight / 2;
  const radius = coverRadius(innerWidth / 2, y);

  // Uygulamayı yeşil perdenin üstüne alıp ortadan açılan bir daireyle göster
  appRoot.style.zIndex = '60';
  await animate(
    appRoot,
    [
      { clipPath: `circle(0px at 50% ${y}px)`, transform: 'scale(1.06)', transformOrigin: `50% ${y}px` },
      { clipPath: `circle(${radius}px at 50% ${y}px)`, transform: 'scale(1)', transformOrigin: `50% ${y}px` },
    ],
    { duration: TIMING.reveal, easing: EASE.inOut, fill: 'none' },
  );
  appRoot.style.removeProperty('z-index');
};

export const createIntro = (host) => {
  let overlay = null;

  const shouldShow = () => !(INTRO.oncePerSession && sessionStore.get(INTRO.storageKey));

  /** Giriş ekranını gösterir; kullanıcı "Başla"ya basıp ekran kaplanınca çözülür */
  const show = () =>
    new Promise((resolve) => {
      host.innerHTML = String(IntroTemplate());
      overlay = qs('[data-intro]', host);
      const button = qs('[data-intro-start]', overlay);
      button.focus({ preventScroll: true });

      button.addEventListener(
        'click',
        async () => {
          button.disabled = true;
          sessionStore.set(INTRO.storageKey, '1');
          if (!prefersReducedMotion()) await playCover(overlay, centerOf(button));
          resolve();
        },
        { once: true },
      );
    });

  /** Uygulama çizildikten sonra çağrılır; perdeyi kaldırır */
  const hide = async (appRoot) => {
    if (!overlay) return;
    if (prefersReducedMotion()) {
      await animate(overlay, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    } else {
      await playReveal(appRoot);
    }
    host.replaceChildren();
    overlay = null;
  };

  return { shouldShow, show, hide };
};
