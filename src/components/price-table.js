import { href, paths } from '../config/routes.js';
import { toneOf } from '../config/theme.js';
import { cx, html } from '../core/dom.js';
import { allDurations, findPlan, getPackages, nameLangOf } from '../services/catalog.js';
import { applyDiscount } from '../services/pricing.js';
import { formatMonths, formatNumber, formatPrice, formatRate } from '../utils/format.js';
import { Icon } from './icon.js';

/*
 * İki düzen, aynı veri:
 *  - Geniş ekran (md = 768px ve üstü): klasik tablo — satırda paket, sütunlarda süreler.
 *    (Klasik tablo ~620px ister; daha dar ekranda son sütun sığmaz.)
 *  - Mobil / dar ekran: paket adı fiyatların üstünde tam genişlikte, 5 süre eşit sütunlarda;
 *    süre başlığı kaydırırken üstte sabit kalır. Yatay kaydırma olmaz.
 */

/** Tablo hücresinin verisi — plan satışta değilse null */
const cellOf = (pkg, months, rate) => {
  const plan = findPlan(pkg, months);
  if (!plan) return null;
  return { plan, price: applyDiscount(plan.price, rate), link: href(paths.plan(pkg.id, months, rate || null)) };
};

const captionOf = (rate) => (rate ? `${formatRate(rate)} indirimli fiyatlar` : 'Liste fiyatları');

const PackageName = (pkg, { iconSize = 'size-8 text-sm' } = {}) => html`
  <a href="${href(paths.package(pkg.id))}" class="flex items-center gap-2.5 transition-colors hover:text-brand-bright">
    <span class="${cx('grid shrink-0 place-items-center rounded-lg', iconSize, toneOf(pkg.tone).iconBox)}">${Icon(pkg.icon)}</span>
    <span lang="${nameLangOf(pkg)}">${pkg.name}</span>
  </a>
`;

/* ---------- Geniş ekran ---------- */

const WideCell = (cell, rate) =>
  cell
    ? html`
        <td class="px-1.5 py-1.5 text-right">
          <a href="${cell.link}" class="block rounded-lg px-2 py-1.5 transition-colors duration-200 hover:bg-brand/10">
            <span class="price block text-base">${formatPrice(cell.price)}</span>
            ${rate ? html`<span class="block text-[11px] text-fog line-through">${formatPrice(cell.plan.price)}</span>` : ''}
            ${cell.plan.sessions ? html`<span class="block text-[11px] text-fog">${cell.plan.sessions} Ders</span>` : ''}
          </a>
        </td>
      `
    : html`<td class="px-3 py-3 text-right text-fog/40">—</td>`;

const WideTable = (packages, durations, rate) => html`
  <table class="w-full border-collapse text-sm max-md:hidden">
    <caption class="sr-only">${captionOf(rate)}</caption>
    <thead>
      <tr class="border-b border-line">
        <th scope="col" class="eyebrow px-4 py-3 text-left">Paket</th>
        ${durations.map((months) => html`<th scope="col" class="eyebrow px-3.5 py-3 text-right">${formatMonths(months)}</th>`)}
      </tr>
    </thead>
    <tbody class="divide-y divide-line">
      ${packages.map(
        (pkg) => html`
          <tr class="transition-colors hover:bg-snow/[0.03]">
            <th scope="row" class="px-4 py-3 text-left font-medium whitespace-nowrap">${PackageName(pkg)}</th>
            ${durations.map((months) => WideCell(cellOf(pkg, months, rate), rate))}
          </tr>
        `,
      )}
    </tbody>
  </table>
`;

/* ---------- Mobil ---------- */

/** Uygulama başlığının altında sabit kalan süre başlığı */
const STICKY_HEAD = 'sticky top-[calc(4rem+env(safe-area-inset-top))] z-10 bg-ink-2/95 backdrop-blur-md';

const CompactCell = (cell, rate) =>
  cell
    ? html`
        <td class="px-0.5 pb-2.5 text-center align-top">
          <a href="${cell.link}" class="block rounded-lg py-1.5 transition-colors duration-200 hover:bg-brand/10 active:bg-brand/15">
            <span class="price block text-[15px] leading-tight">${formatNumber(cell.price)}</span>
            ${rate ? html`<span class="block text-[10px] text-fog line-through">${formatNumber(cell.plan.price)}</span>` : ''}
            ${cell.plan.sessions ? html`<span class="block text-[10px] text-fog">${cell.plan.sessions} ders</span>` : ''}
          </a>
        </td>
      `
    : html`<td class="px-0.5 pb-2.5 text-center align-top"><span class="block py-1.5 text-fog/40">—</span></td>`;

const CompactTable = (packages, durations, rate) => html`
  <table class="w-full table-fixed border-collapse md:hidden">
    <caption class="sr-only">${captionOf(rate)} (₺)</caption>
    <thead>
      <tr>
        ${durations.map(
          (months) => html`
            <th scope="col" class="${cx(STICKY_HEAD, 'border-b border-line px-0.5 py-2.5 text-center text-[11px] font-semibold tracking-wider text-fog uppercase')}">
              ${formatMonths(months)}
            </th>
          `,
        )}
      </tr>
    </thead>
    ${packages.map(
      (pkg) => html`
        <tbody class="border-b border-line last:border-b-0">
          <tr>
            <th scope="rowgroup" colspan="${durations.length}" class="px-3 pt-3 pb-1 text-left text-sm font-semibold">
              ${PackageName(pkg, { iconSize: 'size-6 text-xs' })}
            </th>
          </tr>
          <tr>
            ${durations.map((months) => CompactCell(cellOf(pkg, months, rate), rate))}
          </tr>
        </tbody>
      `,
    )}
  </table>
`;

/** Tüm paketler × süreler; `rate` 0 ise liste fiyatları */
export const PriceTable = (rate = 0) => {
  const packages = getPackages();
  const durations = allDurations();
  return html`
    <div class="overflow-clip rounded-brand border border-line bg-ink-3">
      ${WideTable(packages, durations, rate)} ${CompactTable(packages, durations, rate)}
    </div>
  `;
};
