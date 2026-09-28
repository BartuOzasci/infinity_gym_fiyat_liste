import { toneOf } from '../config/theme.js';
import { cx, html, rise } from '../core/dom.js';
import { nameLangOf } from '../services/catalog.js';
import { Icon } from './icon.js';
import { Notice } from './notice.js';

/** Paket başlığı: ikon, ad, kısa açıklama ve (varsa) kart notları */
export const PackageHero = (pkg, { subtitle = pkg.tagline, index = 1, animate = true } = {}) => {
  const tone = toneOf(pkg.tone);
  return html`
    <section class="flex flex-col gap-4" ${rise(index, animate)}>
      <div class="flex items-center gap-4">
        <span class="${cx('grid size-14 shrink-0 place-items-center rounded-2xl text-2xl', tone.iconBox)}">
          ${Icon(pkg.icon)}
        </span>
        <div class="min-w-0">
          <h1 lang="${nameLangOf(pkg)}" class="font-display text-3xl font-semibold uppercase leading-tight tracking-wide sm:text-4xl">${pkg.name}</h1>
          <p class="text-sm text-fog">${subtitle}</p>
        </div>
      </div>
      ${pkg.notes?.map(Notice)}
    </section>
  `;
};
