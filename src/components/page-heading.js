import { html, rise } from '../core/dom.js';

export const PageHeading = ({ eyebrow, title, description, aside = '', index = 0 }) => html`
  <header class="mb-6 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between" ${rise(index)}>
    <div>
      ${eyebrow ? html`<p class="eyebrow text-brand-bright">${eyebrow}</p>` : ''}
      <h1 class="mt-1 font-display text-3xl font-semibold uppercase tracking-wide sm:text-4xl">${title}</h1>
      ${description ? html`<p class="mt-2 max-w-xl text-sm text-fog sm:text-base">${description}</p>` : ''}
    </div>
    ${aside}
  </header>
`;
