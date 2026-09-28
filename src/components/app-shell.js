import { html } from '../core/dom.js';
import { AppFooter } from './app-footer.js';
import { AppHeader } from './app-header.js';

const activeTab = (routeName) => (routeName === 'table' ? 'table' : 'packages');

/** Her sayfada ortak olan iskelet: arka plan, üst menü, içerik, alt bilgi */
export const AppShell = ({ route, content }) => html`
  <div class="app-backdrop" aria-hidden="true"></div>
  ${AppHeader({ active: activeTab(route.name) })}
  <main id="main" tabindex="-1" class="container-app flex-1 pt-6 pb-16 outline-none sm:pt-10">${content}</main>
  ${AppFooter()}
`;
