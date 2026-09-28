/**
 * Seçilen teklifi WhatsApp / not için kopyalanabilir metne çevirir.
 */
import { BRAND } from '../config/brand.js';
import { formatMonths, formatPrice, formatRate } from '../utils/format.js';

export const quoteToText = (pkg, plan, quote) =>
  [
    `${BRAND.name} · ${pkg.name} · ${formatMonths(plan.months)}${plan.sessions ? ` (${plan.sessions} Ders)` : ''}`,
    `Liste fiyatı: ${formatPrice(quote.listPrice)}`,
    `${formatRate(quote.rate)} indirimli: ${formatPrice(quote.finalPrice)}`,
    `Hizmet bedeli: ${formatPrice(quote.serviceFee)}`,
    `Toplam: ${formatPrice(quote.total)}`,
  ].join('\n');
