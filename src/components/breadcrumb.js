import { href } from '../config/routes.js';
import { html, rise } from '../core/dom.js';
import { Icon } from './icon.js';

const Crumb = (item, index, isLast) => html`
  <li class="flex items-center gap-1.5">
    ${index > 0 ? Icon('chevron-right', 'text-[10px] opacity-50') : ''}
    ${isLast
      ? html`<span aria-current="page" class="font-medium text-snow">${item.label}</span>`
      : html`<a href="${href(item.path)}" class="transition-colors hover:text-brand-bright">${item.label}</a>`}
  </li>
`;

/**
 * @param {{ label: string, path?: string }[]} items  Son öğe mevcut sayfadır.
 * Geri düğmesi bir önceki öğeye gider.
 */
export const Breadcrumb = (items, { animate = true } = {}) => {
  const parent = items.at(-2);
  return html`
    <nav aria-label="Konum" class="mb-5 flex items-center gap-3" ${rise(0, animate)}>
      ${parent ? html`<a href="${href(parent.path)}" class="icon-btn" aria-label="Geri: ${parent.label}">${Icon('arrow-left')}</a>` : ''}
      <ol class="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-fog">
        ${items.map((item, i) => Crumb(item, i, i === items.length - 1))}
      </ol>
    </nav>
  `;
};
