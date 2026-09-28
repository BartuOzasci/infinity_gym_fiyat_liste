import { cx, html } from '../core/dom.js';
import { Icon } from './icon.js';

const VARIANTS = {
  info: { icon: 'info-circle', box: 'border-brand/30 bg-brand/10', iconColor: 'text-brand-bright' },
  alert: { icon: 'exclamation-triangle', box: 'border-alert/40 bg-alert/10', iconColor: 'text-alert' },
};

export const Notice = ({ type = 'info', text }) => {
  const variant = VARIANTS[type] ?? VARIANTS.info;
  return html`
    <p role="note" class="${cx('flex items-start gap-3 rounded-brand-sm border px-4 py-3 text-sm', variant.box)}">
      ${Icon(variant.icon, cx('mt-0.5 shrink-0', variant.iconColor))}
      <span>${text}</span>
    </p>
  `;
};
