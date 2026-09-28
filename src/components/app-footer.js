import { PRICING } from '../config/app.config.js';
import { BRAND } from '../config/brand.js';
import { html } from '../core/dom.js';
import { formatPrice } from '../utils/format.js';
import { Icon } from './icon.js';

export const AppFooter = () => html`
  <footer class="border-t border-line bg-ink-2/60 pb-[env(safe-area-inset-bottom)]">
    <div class="container-app flex flex-col gap-2 py-6 text-xs text-fog sm:flex-row sm:items-center sm:justify-between">
      <p class="flex items-center gap-2">
        ${Icon('receipt', 'text-brand')} Tüm üyeliklerde ${formatPrice(PRICING.serviceFee)} hizmet bedeli alınmaktadır.
      </p>
      <p>${BRAND.name} · ${BRAND.branches.join(' · ')}</p>
    </div>
  </footer>
`;
