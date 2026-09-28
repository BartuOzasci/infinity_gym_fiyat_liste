import { cx, html } from '../core/dom.js';
import { Icon } from './icon.js';

const STEPS = ['Paket', 'Süre', 'İndirim'];

/** Akışı anlatan küçük adım göstergesi: Paket → Süre → İndirim */
export const Steps = ({ current = 0, className = '' } = {}) => html`
  <ol class="${cx('flex items-center gap-2 text-xs font-medium', className)}" aria-label="Adımlar">
    ${STEPS.map(
      (label, i) => html`
        <li class="flex items-center gap-2">
          ${i > 0 ? Icon('chevron-right', 'text-[10px] text-fog/50') : ''}
          <span
            class="${cx(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1',
              i === current ? 'border-brand/50 bg-brand/15 text-brand-bright' : 'border-line text-fog',
            )}"
          >
            <span class="font-display tabular-nums">${i + 1}</span>${label}
          </span>
        </li>
      `,
    )}
  </ol>
`;
