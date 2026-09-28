import { href, paths } from '../config/routes.js';
import { cx, html, raw, rise } from '../core/dom.js';
import { MAX_RATE, createQuotes } from '../services/pricing.js';
import { formatPrice, formatRate } from '../utils/format.js';
import { Icon } from './icon.js';

const Stat = ({ label, value, valueClass = '', className = '' }) => html`
  <div class="${className}">
    <dt class="text-[11px] tracking-wider text-fog uppercase">${label}</dt>
    <dd class="${cx('price mt-0.5 text-base', valueClass)}">${value}</dd>
  </div>
`;

/** Seçili oranın açılan detayı: aylık, kazanç, hizmet bedeli, toplam + kopyala */
const QuoteDetails = (quote, showMonthly) => html`
  <div class="animate-pop border-t border-brand/25 px-4 pt-4 pb-4 sm:px-5">
    <dl class="grid grid-cols-2 gap-4 sm:grid-cols-3">
      ${showMonthly ? Stat({ label: 'Aylık', value: formatPrice(quote.monthly), className: 'sm:hidden' }) : ''}
      ${Stat({ label: 'Kazanç', value: formatPrice(quote.saving), valueClass: 'text-brand-bright' })}
      ${Stat({ label: 'Hizmet bedeli', value: `+ ${formatPrice(quote.serviceFee)}` })}
      ${Stat({ label: 'Toplam', value: formatPrice(quote.total), valueClass: 'text-xl text-snow' })}
    </dl>
    <button type="button" data-action="copy-quote" class="btn-brand mt-4 w-full sm:w-auto">
      ${Icon('copy')} Teklifi kopyala
    </button>
  </div>
`;

const DiscountRow = ({ pkg, plan, quote, isSelected, index, animate }) => {
  // 1 aylık planda "aylık" tutar fiyatın aynısıdır, gösterilmez (satırda geniş ekranda, detayda mobilde)
  const showMonthly = plan.months > 1;
  return html`
    <li
      class="${cx(
        'overflow-hidden rounded-brand border transition-[border-color,background-color,box-shadow] duration-300',
        isSelected ? 'border-brand/60 bg-brand/[0.07] shadow-glow' : 'border-line bg-ink-3/70 hover:border-brand/30',
      )}"
      ${rise(index, animate)}
    >
      <a
        href="${href(paths.plan(pkg.id, plan.months, isSelected ? null : quote.rate))}"
        data-replace
        ${isSelected ? raw('aria-current="true"') : ''}
        class="flex items-center gap-4 p-3 pr-4 sm:p-4"
      >
        <span class="${cx('rate-badge', isSelected ? 'bg-brand text-ink' : 'bg-brand/12 text-brand-bright')}">
          ${formatRate(quote.rate)}
        </span>

        <span class="min-w-0 flex-1">
          <span class="flex flex-wrap items-baseline gap-x-2.5">
            <span class="price text-2xl sm:text-3xl">${formatPrice(quote.finalPrice)}</span>
            <span class="text-xs text-fog line-through decoration-alert/70">${formatPrice(quote.listPrice)}</span>
          </span>
          <span class="mt-2 block h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <span class="block h-full rounded-full bg-brand" style="width:${Math.round((quote.rate / MAX_RATE) * 100)}%"></span>
          </span>
        </span>

        ${showMonthly
          ? html`
              <span class="hidden text-right sm:block">
                <span class="block text-[11px] tracking-wider text-fog uppercase">Aylık</span>
                <span class="price text-base">${formatPrice(quote.monthly)}</span>
              </span>
            `
          : ''}

        ${Icon('chevron-down', cx('text-fog transition-transform duration-300', isSelected && 'rotate-180 text-brand-bright'))}
      </a>
      ${isSelected ? QuoteDetails(quote, showMonthly) : ''}
    </li>
  `;
};

/** Seçilen süre için tüm indirim oranlarının fiyat listesi */
export const DiscountLadder = ({ pkg, plan, selectedRate, startIndex = 0, animate = true }) => html`
  <ol class="grid gap-2.5" aria-label="İndirimli fiyatlar">
    ${createQuotes(plan).map((quote, i) =>
      DiscountRow({ pkg, plan, quote, isSelected: quote.rate === selectedRate, index: startIndex + i, animate }),
    )}
  </ol>
`;
