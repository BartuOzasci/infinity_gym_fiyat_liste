import { href, paths } from '../config/routes.js';
import { cx, html, raw } from '../core/dom.js';
import { DISCOUNT_RATES } from '../services/pricing.js';
import { formatRate } from '../utils/format.js';

const OPTIONS = [{ rate: 0, label: 'Liste' }, ...DISCOUNT_RATES.map((rate) => ({ rate, label: formatRate(rate) }))];

/** Tablo görünümündeki oran seçici */
export const RateChips = (activeRate) => html`
  <div role="group" aria-label="İndirim oranı" class="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap">
    ${OPTIONS.map(({ rate, label }) => {
      const isActive = rate === activeRate;
      return html`
        <a
          href="${href(paths.table(rate || null))}"
          data-replace
          ${isActive ? raw('aria-current="true"') : ''}
          class="${cx(
            'rounded-full border px-3.5 py-1.5 text-center font-display text-sm font-semibold tabular-nums tracking-wide transition-colors duration-200',
            isActive ? 'border-brand bg-brand text-ink' : 'border-line bg-ink-2/80 text-fog hover:border-brand/40 hover:text-snow',
          )}"
        >
          ${label}
        </a>
      `;
    })}
  </div>
`;
