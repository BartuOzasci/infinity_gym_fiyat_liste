import { href, paths } from '../config/routes.js';
import { cx, html, rise } from '../core/dom.js';
import { isAvailable } from '../services/catalog.js';
import { MAX_RATE, applyDiscount, perMonth } from '../services/pricing.js';
import { formatPrice, formatRate } from '../utils/format.js';
import { Icon } from './icon.js';

const MonthsLabel = (plan, muted = false) => html`
  <p class="${cx('font-display text-4xl font-semibold leading-none', muted && 'text-fog/40')}">
    ${plan.months}<span class="ml-1 text-base font-medium ${muted ? '' : 'text-fog'}">Ay</span>
  </p>
`;

const UnavailablePlan = (plan, index) => html`
  <div class="flex flex-col justify-between rounded-brand border border-dashed border-line p-4" ${rise(index)}>
    ${MonthsLabel(plan, true)}
    <p class="mt-6 flex items-center gap-1.5 text-xs text-fog/70">${Icon('x-circle')} Satışta yok</p>
  </div>
`;

const BestBadge = () => html`
  <span class="absolute top-3 right-3 grid size-7 place-items-center rounded-full bg-brand text-sm text-ink" title="En avantajlı süre">
    ${Icon('trophy')}<span class="sr-only">En avantajlı süre</span>
  </span>
`;

/** Süre kutusu — tıklanınca indirimli fiyatlar açılır */
export const PlanCard = ({ pkg, plan, isBest = false, index = 0 }) => {
  if (!isAvailable(plan)) return UnavailablePlan(plan, index);

  return html`
    <a href="${href(paths.plan(pkg.id, plan.months))}" class="${cx('card-link group p-4', isBest && 'border-brand/40')}" ${rise(index)}>
      ${isBest ? BestBadge() : ''}
      ${MonthsLabel(plan)}
      ${plan.sessions ? html`<p class="mt-1 text-xs text-fog">${plan.sessions} Ders</p>` : ''}

      <p class="price mt-5 text-xl">${formatPrice(plan.price)}</p>
      ${plan.months > 1 ? html`<p class="text-xs text-fog">Aylık ${formatPrice(perMonth(plan.price, plan.months))}</p>` : ''}

      <p class="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3 text-xs">
        <span class="text-fog">${formatRate(MAX_RATE)} ile</span>
        <span class="price text-sm text-brand-bright">${formatPrice(applyDiscount(plan.price, MAX_RATE))}</span>
      </p>
    </a>
  `;
};
