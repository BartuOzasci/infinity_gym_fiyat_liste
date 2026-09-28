/**
 * Saf fiyat hesapları — DOM veya veri bağımlılığı yoktur, kolayca test edilir.
 */
import { PRICING } from '../config/app.config.js';

export const DISCOUNT_RATES = PRICING.discountRates;
export const MAX_RATE = Math.max(...DISCOUNT_RATES);

/** Geçerli bir indirim oranıysa sayı, değilse null döner */
export const parseRate = (value) => {
  const rate = Number(value);
  return DISCOUNT_RATES.includes(rate) ? rate : null;
};

export const applyDiscount = (price, rate = 0) => Math.round((price * (100 - rate)) / 100);

export const perMonth = (price, months) => Math.round(price / months);

/**
 * Bir plan ve indirim oranı için tüm fiyat kalemlerini üretir.
 * @returns {{ rate, listPrice, finalPrice, saving, monthly, serviceFee, total }}
 */
export const createQuote = ({ price, months }, rate = 0, serviceFee = PRICING.serviceFee) => {
  const finalPrice = applyDiscount(price, rate);
  return {
    rate,
    listPrice: price,
    finalPrice,
    saving: price - finalPrice,
    monthly: perMonth(finalPrice, months),
    serviceFee,
    total: finalPrice + serviceFee,
  };
};

export const createQuotes = (plan, rates = DISCOUNT_RATES) => rates.map((rate) => createQuote(plan, rate));
