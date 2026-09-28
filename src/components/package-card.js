import { href, paths } from '../config/routes.js';
import { toneOf } from '../config/theme.js';
import { cx, html, rise } from '../core/dom.js';
import { availablePlans, nameLangOf, startingPlan } from '../services/catalog.js';
import { formatMonths, formatPrice } from '../utils/format.js';
import { Icon } from './icon.js';

/** Ana sayfadaki paket kutusu — tıklanınca süre seçimine gider */
export const PackageCard = (pkg, index) => {
  const tone = toneOf(pkg.tone);
  const start = startingPlan(pkg);

  return html`
    <a href="${href(paths.package(pkg.id))}" class="card-link group p-5" ${rise(index)}>
      <span class="${cx('absolute inset-x-5 top-0 h-px opacity-70', tone.accent)}" aria-hidden="true"></span>

      <div class="flex items-start justify-between gap-3">
        <span class="${cx('grid size-12 place-items-center rounded-xl text-xl', tone.iconBox)}">${Icon(pkg.icon)}</span>
        <span class="arrow-chip">${Icon('arrow-right')}</span>
      </div>

      <h2 lang="${nameLangOf(pkg)}" class="mt-5 font-display text-2xl font-semibold uppercase tracking-wide">${pkg.name}</h2>
      <p class="mt-1 text-sm text-fog">${pkg.tagline}</p>

      <div class="mt-auto pt-6">
        <p class="eyebrow">Başlangıç</p>
        <p class="mt-1 flex items-baseline gap-2">
          <span class="price text-2xl">${formatPrice(start.price)}</span>
          <span class="text-xs text-fog">/ ${formatMonths(start.months)}</span>
        </p>
        <div class="mt-4 flex flex-wrap gap-1.5">
          ${availablePlans(pkg).map((plan) => html`<span class="chip">${formatMonths(plan.months)}</span>`)}
        </div>
      </div>
    </a>
  `;
};
