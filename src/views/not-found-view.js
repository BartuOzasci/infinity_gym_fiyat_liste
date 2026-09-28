import { href, paths } from '../config/routes.js';
import { html, rise } from '../core/dom.js';
import { Icon } from '../components/icon.js';

export const NotFoundView = {
  key: () => 'not-found',
  title: () => 'Bulunamadı',

  render() {
    return html`
      <section class="surface mx-auto mt-6 max-w-md p-8 text-center" ${rise(0)}>
        <span class="mx-auto grid size-14 place-items-center rounded-2xl bg-alert/15 text-2xl text-alert">
          ${Icon('exclamation-triangle')}
        </span>
        <h1 class="mt-5 font-display text-2xl font-semibold uppercase tracking-wide">Sayfa bulunamadı</h1>
        <p class="mt-2 text-sm text-fog">Aradığın paket ya da süre mevcut değil.</p>
        <a href="${href(paths.home())}" class="btn-brand mt-6">${Icon('arrow-left')} Paketlere dön</a>
      </section>
    `;
  },
};
