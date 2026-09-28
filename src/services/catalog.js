/**
 * Paket verisine erişim katmanı. Görünümler veriyi doğrudan değil,
 * bu fonksiyonlar üzerinden okur.
 */
import { PACKAGES } from '../data/packages.js';
import { perMonth } from './pricing.js';

export const getPackages = () => PACKAGES;

export const findPackage = (id) => PACKAGES.find((pkg) => pkg.id === id) ?? null;

/** Paket adının dili — büyük harf dönüşümünün doğru yapılması için */
export const nameLangOf = (pkg) => pkg.nameLang ?? 'tr';

export const isAvailable =(plan) => Number.isFinite(plan?.price);

export const findPlan = (pkg, months) => {
  const plan = pkg?.plans.find((item) => item.months === Number(months));
  return isAvailable(plan) ? plan : null;
};

export const availablePlans = (pkg) => pkg.plans.filter(isAvailable);

export const startingPlan = (pkg) =>
  availablePlans(pkg).reduce((min, plan) => (plan.price < min.price ? plan : min));

/** Aylık bedeli en düşük plan (birden fazla seçenek varsa) */
export const bestValuePlan = (pkg) => {
  const options = availablePlans(pkg);
  if (options.length < 2) return null;
  return options.reduce((best, plan) =>
    perMonth(plan.price, plan.months) < perMonth(best.price, best.months) ? plan : best,
  );
};

/** Tüm paketlerde geçen süreler (ay), küçükten büyüğe */
export const allDurations = () =>
  [...new Set(PACKAGES.flatMap((pkg) => pkg.plans.map((plan) => plan.months)))].sort((a, b) => a - b);
