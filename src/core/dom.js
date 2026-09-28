/**
 * Küçük DOM yardımcıları: güvenli HTML şablonu, sınıf birleştirme ve
 * olay yetkilendirme (event delegation).
 */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

/** Önceden kaçışlanmış (güvenli) HTML parçası */
class SafeHtml {
  constructor(value) {
    this.value = value;
  }

  toString() {
    return this.value;
  }
}

export const raw = (value) => new SafeHtml(String(value));

const serialize = (value) => {
  if (value == null || value === false) return '';
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(serialize).join('');
  return escapeHtml(value);
};

/**
 * Etiketli şablon: içeriye gömülen değerler otomatik kaçışlanır,
 * iç içe `html` sonuçları ve diziler olduğu gibi eklenir.
 */
export const html = (strings, ...values) =>
  raw(strings.reduce((out, chunk, i) => out + chunk + (i < values.length ? serialize(values[i]) : ''), ''));

/** Koşullu sınıf listesi: cx('a', isOn && 'b') → "a b" */
export const cx = (...classes) => classes.flat().filter(Boolean).join(' ');

export const qs = (selector, root = document) => root.querySelector(selector);

/** `root` içindeki `selector` ile eşleşen öğeler için tek bir dinleyici */
export const delegate = (root, type, selector, handler) => {
  const listener = (event) => {
    const target = event.target.closest(selector);
    if (target && root.contains(target)) handler(event, target);
  };
  root.addEventListener(type, listener);
  return () => root.removeEventListener(type, listener);
};

/** Bir `data-slot` alanının içeriğini değiştirir */
export const patchSlot = (root, name, content) => {
  const slot = qs(`[data-slot="${name}"]`, root);
  if (slot) slot.innerHTML = String(content);
};

/** Kademeli giriş animasyonu için öznitelik (bkz. styles/animations.css) */
export const rise = (index = 0, enabled = true) => (enabled ? raw(`data-rise style="--i:${index}"`) : '');
