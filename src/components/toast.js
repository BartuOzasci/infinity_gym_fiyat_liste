import { cx, html } from '../core/dom.js';
import { animate } from '../utils/motion.js';
import { Icon } from './icon.js';

const TYPES = {
  success: { icon: 'check2-circle', color: 'text-brand-bright' },
  error: { icon: 'x-circle', color: 'text-alert' },
  info: { icon: 'info-circle', color: 'text-brand-bright' },
};

const DURATION = 2400;

/** Ekranın altında kısa bildirim gösterir: toast.show('Kopyalandı') */
export const createToast = () => {
  const region = document.createElement('div');
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  region.className =
    'pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]';
  document.body.append(region);

  let timer;

  const hide = async () => {
    await animate(region.firstElementChild, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(8px)' }], {
      duration: 200,
    });
    region.replaceChildren();
  };

  const show = (message, type = 'success') => {
    const { icon, color } = TYPES[type] ?? TYPES.info;
    region.innerHTML = String(html`
      <div class="animate-pop flex items-center gap-2.5 rounded-full border border-line bg-ink-2/95 px-4 py-2.5 text-sm shadow-2xl backdrop-blur-xl">
        ${Icon(icon, cx('text-base', color))}<span>${message}</span>
      </div>
    `);
    clearTimeout(timer);
    timer = setTimeout(hide, DURATION);
  };

  return { show };
};
