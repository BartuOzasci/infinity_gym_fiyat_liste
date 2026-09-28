import { cx, html } from '../core/dom.js';

/** Bootstrap Icons: Icon('arrow-right', 'text-lg') */
export const Icon = (name, className = '') =>
  html`<i class="${cx('bi', `bi-${name}`, className)}" aria-hidden="true"></i>`;
