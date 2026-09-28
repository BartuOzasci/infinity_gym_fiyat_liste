import { LOCALE } from '../config/app.config.js';

const numberFormatter = new Intl.NumberFormat(LOCALE.language, { maximumFractionDigits: 0 });

/** 10000 → "10.000" */
export const formatNumber = (value) => numberFormatter.format(value);

/** 10000 → "10.000 ₺" (aradaki boşluk bölünmez: fiyat iki satıra kırılmaz) */
export const formatPrice = (value) => `${formatNumber(value)} ${LOCALE.currencySymbol}`;

/** 30 → "%30" */
export const formatRate = (rate) => `%${rate}`;

/** 6 → "6 Ay" */
export const formatMonths = (months) => `${months} Ay`;
