/**
 * Uygulama kabuğu: router'ı dinler, doğru görünümü çizer ve tıklamaları
 * görünümlere dağıtır. Görünümlerin kendisi `views/` altındadır.
 */
import { BRAND } from './config/brand.js';
import { ROUTES } from './config/routes.js';
import { delegate, qs } from './core/dom.js';
import { HashRouter } from './core/router.js';
import { AppShell } from './components/app-shell.js';
import { createToast } from './components/toast.js';
import { VIEWS } from './views/index.js';

const isModifiedClick = (event) => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

export const createApp = (root) => {
  const router = new HashRouter(ROUTES);
  const toast = createToast();
  let current = { view: null, key: null };

  const setTitle = (view, params) => {
    const title = view.title?.(params);
    document.title = title ? `${title} · ${BRAND.appName}` : BRAND.appName;
  };

  const render = (route) => {
    const view = VIEWS[route.name] ?? VIEWS['not-found'];
    const key = view.key?.(route.params) ?? route.path;
    setTitle(view, route.params);

    // Aynı sayfa içinde küçük değişiklik (süre / oran) → yalnızca ilgili alanları güncelle
    if (view === current.view && key === current.key && view.update?.(root, route.params)) return;

    const isFirstRender = current.view === null;
    root.innerHTML = String(AppShell({ route, content: view.render(route.params) }));
    current = { view, key };

    if (!isFirstRender) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      qs('#main', root)?.focus({ preventScroll: true });
    }
  };

  /** `data-replace` linkleri geçmişe yeni kayıt eklemez (oran / süre seçimi) */
  const onReplaceLink = (event, link) => {
    if (isModifiedClick(event)) return;
    event.preventDefault();
    router.navigate(link.getAttribute('href').replace(/^#/, ''), { replace: true });
  };

  const onAction = (event, element) => {
    const handler = current.view?.actions?.[element.dataset.action];
    if (!handler) return;
    event.preventDefault();
    handler({ element, route: router.current, toast });
  };

  return {
    start() {
      delegate(root, 'click', 'a[data-replace]', onReplaceLink);
      delegate(root, 'click', '[data-action]', onAction);
      router.subscribe(render);
      router.start();
    },
    notify: (message, type) => toast.show(message, type),
  };
};
