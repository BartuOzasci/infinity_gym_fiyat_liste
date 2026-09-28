import { href, paths } from '../config/routes.js';
import { cx, html, raw } from '../core/dom.js';
import { availablePlans } from '../services/catalog.js';
import { formatMonths } from '../utils/format.js';

/** İndirim ekranında geri dönmeden süre değiştirmek için segment kontrol */
export const DurationSwitch = ({ pkg, months, rate }) => {
  const options = availablePlans(pkg);
  if (options.length < 2) return '';

  return html`
    <div
      role="group"
      aria-label="Süre değiştir"
      class="flex w-full gap-1 rounded-full border border-line bg-ink-2/80 p-1 sm:w-fit"
    >
      ${options.map((plan) => {
        const isActive = plan.months === months;
        return html`
          <a
            href="${href(paths.plan(pkg.id, plan.months, rate))}"
            data-replace
            ${isActive ? raw('aria-current="true"') : ''}
            class="${cx(
              'flex-1 rounded-full px-1 py-1.5 text-center text-sm font-medium whitespace-nowrap transition-colors duration-200 sm:flex-none sm:px-3.5',
              isActive ? 'bg-snow text-ink' : 'text-fog hover:text-snow',
            )}"
          >
            ${formatMonths(plan.months)}
          </a>
        `;
      })}
    </div>
  `;
};
