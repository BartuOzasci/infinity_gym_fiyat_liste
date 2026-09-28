/** Animasyon yardımcıları (Web Animations API) */

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const EASE = Object.freeze({
  out: 'cubic-bezier(0.22, 1, 0.36, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  in: 'cubic-bezier(0.55, 0, 1, 0.45)',
});

/** Öğeyi canlandırır ve bitişini bekleyen bir Promise döner */
export const animate = (element, keyframes, options) => {
  if (!element) return Promise.resolve();
  return element.animate(keyframes, { fill: 'forwards', ...options }).finished;
};
