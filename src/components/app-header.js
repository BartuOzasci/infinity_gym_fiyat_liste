import { BRAND } from '../config/brand.js';
import { href, paths } from '../config/routes.js';
import { cx, html, raw } from '../core/dom.js';
import { assetUrl } from '../utils/assets.js';
import { Icon } from './icon.js';

const NAV_ITEMS = [
  { id: 'packages', label: 'Paketler', icon: 'grid-3x3-gap', path: paths.home() },
  { id: 'table', label: 'Tablo', icon: 'table', path: paths.table() },
];

const NavLink = ({ label, icon, path }, isActive) => html`
  <a
    href="${href(path)}"
    ${isActive ? raw('aria-current="page"') : ''}
    class="${cx(
      'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200',
      isActive ? 'bg-brand text-ink' : 'text-fog hover:text-snow',
    )}"
  >
    ${Icon(icon)}<span class="max-[359px]:sr-only">${label}</span>
  </a>
`;

export const AppHeader = ({ active }) => html`
  <header class="sticky top-0 z-30 border-b border-line bg-ink/75 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
    <div class="container-app flex h-16 items-center justify-between gap-4">
      <a href="${href(paths.home())}" class="flex shrink-0 items-center rounded-lg" aria-label="${BRAND.name} — Paketler">
        <img src="${assetUrl(BRAND.assets.logo)}" alt="${BRAND.name}" width="597" height="150" class="h-8 w-auto sm:h-9" />
      </a>
      <nav aria-label="Görünüm" class="flex items-center gap-1 rounded-full border border-line bg-ink-2/80 p-1">
        ${NAV_ITEMS.map((item) => NavLink(item, item.id === active))}
      </nav>
    </div>
  </header>
`;
