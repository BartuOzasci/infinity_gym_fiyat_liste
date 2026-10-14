import { href, paths } from '../config/routes.js';
import { html, patchSlot, rise } from '../core/dom.js';
import { Breadcrumb } from '../components/breadcrumb.js';
import { DiscountLadder } from '../components/discount-ladder.js';
import { DurationSwitch } from '../components/duration-switch.js';
import { Icon } from '../components/icon.js';
import { PackageHero } from '../components/package-hero.js';
import { Steps } from '../components/steps.js';
import { findPackage, findPlan } from '../services/catalog.js';
import { DISCOUNT_RATES, createQuote, parseRate, perMonth } from '../services/pricing.js';
import { quoteToText } from '../services/quote-text.js';
import { copyText } from '../utils/clipboard.js';
import { formatMonths, formatPrice } from '../utils/format.js';
import { NotFoundView } from './not-found-view.js';

/** Adres parametrelerini paket / plan / oran nesnelerine çevirir */
const resolve = ({ packageId, months, rate }) => {
  const pkg = findPackage(packageId);
  const plan = findPlan(pkg, months);
  return pkg && plan ? { pkg, plan, rate: parseRate(rate) } : null;
};

const planLabel = (plan) => `${formatMonths(plan.months)}${plan.sessions ? ` · ${plan.sessions} Ders` : ''}`;

const ListPrice = ({ plan }) => html`
  <div class="flex flex-wrap items-end justify-between gap-4 rounded-brand border border-line bg-ink-3/70 p-4 sm:p-5">
    <div>
      <p class="eyebrow">Liste fiyatı · ${planLabel(plan)}</p>
      <p class="price mt-1 text-3xl sm:text-4xl">${formatPrice(plan.price)}</p>
    </div>
    ${plan.months > 1
      ? html`<p class="text-sm text-fog">Aylık <span class="price text-snow">${formatPrice(perMonth(plan.price, plan.months))}</span></p>`
      : ''}
  </div>
`;

/**
 * Süre / oran değiştiğinde sayfanın tamamı yerine yalnızca bu alanlar
 * güncellenir; böylece giriş animasyonları tekrar oynamaz.
 */
const slots = ({ pkg, plan, rate }, animate) => ({
  crumbs: Breadcrumb(
    [
      { label: 'Paketler', path: paths.home() },
      { label: pkg.name, path: paths.package(pkg.id) },
      { label: planLabel(plan) },
    ],
    { animate },
  ),
  summary: html`
    <div class="grid gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        ${DurationSwitch({ pkg, months: plan.months, rate })} ${Steps({ current: 2, className: 'max-sm:hidden' })}
      </div>
      ${ListPrice({ plan })}
    </div>
  `,
  ladder: DiscountLadder({ pkg, plan, selectedRate: rate, startIndex: 4, animate }),
});

/** 3. adım — seçilen süre için indirimli fiyatlar */
export const DiscountsView = {
  key: ({ packageId }) => `discounts:${packageId}`,
  title: (params) => {
    const ctx = resolve(params);
    return ctx && `${ctx.pkg.name} · ${formatMonths(ctx.plan.months)}`;
  },

  render(params) {
    const ctx = resolve(params);
    if (!ctx) return NotFoundView.render();

    const { crumbs, summary, ladder } = slots(ctx, true);
    return html`
      <div data-slot="crumbs">${crumbs}</div>
      ${PackageHero(ctx.pkg, { subtitle: 'İndirimli fiyatlar' })}
      <div class="mt-6" data-slot="summary" ${rise(2)}>${summary}</div>

      <section class="mt-8" aria-labelledby="ladder-title">
        <div class="mb-4 flex flex-wrap items-end justify-between gap-2" ${rise(3)}>
          <h2 id="ladder-title" class="section-title">İndirim oranı</h2>
          <p class="flex items-center gap-1.5 text-xs text-fog">${Icon('hand-index')} Detay ve kopyalama için orana dokun</p>
        </div>
        <div data-slot="ladder">${ladder}</div>
      </section>

      <p class="mt-6 text-center text-xs text-fog" ${rise(5 + DISCOUNT_RATES.length)}>
        Tüm paketleri tek ekranda görmek için
        <a href="${href(paths.table(ctx.rate))}" class="font-medium text-brand-bright underline-offset-4 hover:underline">fiyat tablosuna</a>
        göz at.
      </p>
    `;
  },

  update(root, params) {
    const ctx = resolve(params);
    if (!ctx) return false;
    Object.entries(slots(ctx, false)).forEach(([name, content]) => patchSlot(root, name, content));
    return true;
  },

  actions: {
    async 'copy-quote'({ route, toast }) {
      const ctx = resolve(route.params);
      if (!ctx?.rate) return;
      try {
        await copyText(quoteToText(ctx.pkg, ctx.plan, createQuote(ctx.plan, ctx.rate)));
        toast.show('Teklif panoya kopyalandı');
      } catch {
        toast.show('Kopyalanamadı, lütfen tekrar deneyin', 'error');
      }
    },
  },
};
