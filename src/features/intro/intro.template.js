import { BRAND } from '../../config/brand.js';
import { html } from '../../core/dom.js';
import { Icon } from '../../components/icon.js';
import { assetUrl } from '../../utils/assets.js';

/** Giriş ekranının işaretlemesi — davranış için bkz. intro.js */
export const IntroTemplate = () => html`
  <div
    data-intro
    role="dialog"
    aria-modal="true"
    aria-label="${BRAND.appName}"
    class="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-ink"
  >
    <div class="intro-backdrop pointer-events-none absolute inset-0" aria-hidden="true"></div>

    <div class="relative flex flex-col items-center px-6 text-center">
      <div data-intro-emblem class="relative grid size-44 place-items-center sm:size-52">
        <span class="intro-ring" aria-hidden="true"></span>
        <span class="intro-ring [animation-delay:1.3s]" aria-hidden="true"></span>
        <span class="absolute inset-8 rounded-full bg-brand/20 blur-3xl" aria-hidden="true"></span>
        <img src="${assetUrl(BRAND.assets.mark)}" alt="" width="135" height="141" class="intro-mark relative w-24 sm:w-28" />
      </div>

      <div data-intro-copy class="intro-stagger flex flex-col items-center">
        <h1 lang="en" class="mt-8 font-display text-5xl font-bold tracking-[0.06em] uppercase sm:text-6xl" style="--i:0">
          Infinity <span class="text-brand">Gym</span>
        </h1>
        <p class="eyebrow mt-3" style="--i:1">${BRAND.branches.join(' · ')}</p>
        <p class="mt-6 max-w-xs text-fog" style="--i:2">Üyelik paketleri ve indirimli fiyatlar tek ekranda.</p>
        <div class="mt-10" style="--i:3">
          <button type="button" data-intro-start class="btn-brand intro-cta px-7 py-3 text-base">
            Başla ${Icon('arrow-right')}
          </button>
        </div>
      </div>
    </div>

    <div data-intro-wipe class="intro-wipe pointer-events-none absolute inset-0" aria-hidden="true"></div>
  </div>
`;
