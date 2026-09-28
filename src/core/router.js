/**
 * Hash tabanlı minimal router.
 * "/paket/:packageId/:months/:rate?" gibi desenleri destekler; `?` ile biten
 * parametreler isteğe bağlıdır. Hash kullanıldığı için statik hosting'de ve
 * PWA'da ek sunucu ayarı gerekmez.
 */

const compile = (path) => {
  const keys = [];
  const source = path.replace(/\/:(\w+)(\?)?/g, (_, key, optional) => {
    keys.push(key);
    return optional ? '(?:/([^/]+))?' : '/([^/]+)';
  });
  return { regex: new RegExp(`^${source === '/' ? '' : source}/?$`), keys };
};

export class HashRouter {
  #routes;
  #listeners = new Set();

  constructor(routes) {
    this.#routes = routes.map((route) => ({ ...route, ...compile(route.path) }));
  }

  get current() {
    return this.#match(this.#readPath());
  }

  start() {
    window.addEventListener('hashchange', this.#emit);
    this.#emit();
  }

  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  /** `replace: true` geçmişe yeni kayıt eklemeden adresi değiştirir */
  navigate(path, { replace = false } = {}) {
    if (!replace) {
      window.location.hash = path;
      return;
    }
    history.replaceState(history.state, '', `#${path}`);
    this.#emit();
  }

  #readPath() {
    return decodeURIComponent(window.location.hash.replace(/^#/, '')) || '/';
  }

  #match(path) {
    for (const route of this.#routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = Object.fromEntries(route.keys.map((key, i) => [key, match[i + 1]]));
        return { name: route.name, path, params };
      }
    }
    return { name: 'not-found', path, params: {} };
  }

  #emit = () => {
    const route = this.current;
    this.#listeners.forEach((listener) => listener(route));
  };
}
