import { html, patchSlot, rise } from '../core/dom.js';
import { PageHeading } from '../components/page-heading.js';
import { PriceTable } from '../components/price-table.js';
import { RateChips } from '../components/rate-chips.js';
import { parseRate } from '../services/pricing.js';

const rateOf = (params) => parseRate(params.rate) ?? 0;

/** Tüm paket × süre fiyatlarını seçilen orana göre tek tabloda gösterir */
export const TableView = {
  key: () => 'table',
  title: () => 'Fiyat tablosu',

  render(params) {
    const rate = rateOf(params);
    return html`
      ${PageHeading({
        eyebrow: 'Hızlı bakış',
        title: 'Fiyat tablosu',
        description: 'Tüm paket ve süreler tek tabloda. Bir oran seç, fiyatlar anında güncellensin.',
      })}
      <div class="mb-4" data-slot="rates" ${rise(1)}>${RateChips(rate)}</div>
      <div data-slot="table" ${rise(2)}>${PriceTable(rate)}</div>
      <p class="mt-3 text-xs text-fog" ${rise(3)}>Fiyatlar ₺ cinsindendir. Bir fiyata dokunarak detayını açabilirsin.</p>
    `;
  },

  update(root, params) {
    const rate = rateOf(params);
    patchSlot(root, 'rates', RateChips(rate));
    patchSlot(root, 'table', PriceTable(rate));
    return true;
  },
};
