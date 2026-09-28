/**
 * Paket kartlarının renk tonları. Basılı fiyat kartındaki yeşil / siyah
 * etiketlerin koyu arayüzdeki karşılıkları: yeşil → `brand`, siyah → `mono`.
 * Tailwind sınıfları burada tam yazılır ki derleyici onları bulabilsin.
 */
export const TONES = Object.freeze({
  brand: Object.freeze({
    iconBox: 'bg-brand/15 text-brand-bright ring-1 ring-brand/30',
    accent: 'bg-brand',
    text: 'text-brand-bright',
    glow: 'group-hover:shadow-brand/20',
  }),
  mono: Object.freeze({
    iconBox: 'bg-snow/10 text-snow ring-1 ring-snow/20',
    accent: 'bg-snow',
    text: 'text-snow',
    glow: 'group-hover:shadow-snow/10',
  }),
});

export const toneOf = (name) => TONES[name] ?? TONES.brand;
