import { PRICING } from '../config/app.config.js';
import { html, raw, rise } from '../core/dom.js';
import { Notice } from '../components/notice.js';
import { PackageCard } from '../components/package-card.js';
import { PageHeading } from '../components/page-heading.js';
import { Steps } from '../components/steps.js';
import { getPackages } from '../services/catalog.js';
import { formatPrice } from '../utils/format.js';

/** 1. adım — paket seçimi */
export const PackagesView = {
  key: () => 'packages',
  title: () => 'Paketler',

  render() {
    const packages = getPackages();
    return html`
      ${PageHeading({
        eyebrow: 'Üyelik paketleri',
        title: raw('Paket <span class="text-brand">seç</span>'),
        description: 'Paketi seç, süreyi belirle, indirimli fiyatları anında gör.',
        aside: Steps({ current: 0 }),
      })}

      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        ${packages.map((pkg, i) => PackageCard(pkg, i + 1))}
      </div>

      <div class="mt-8" ${rise(packages.length + 1)}>
        ${Notice({ text: `Tüm üyeliklerde ${formatPrice(PRICING.serviceFee)} hizmet bedeli alınmaktadır.` })}
      </div>
    `;
  },
};
