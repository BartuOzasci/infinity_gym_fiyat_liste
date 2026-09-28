import { html, rise } from '../core/dom.js';
import { Icon } from './icon.js';

const Block = (icon, title, body) => html`
  <div>
    <p class="eyebrow mb-3 flex items-center gap-2">${Icon(icon, 'text-sm text-brand')} ${title}</p>
    ${body}
  </div>
`;

const Schedule = (schedule) =>
  Block(
    'clock',
    'Kullanım saatleri',
    html`
      <ul class="divide-y divide-line rounded-brand-sm border border-line bg-ink-2/60">
        ${schedule.map(
          ({ day, hours }) => html`
            <li class="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
              <span class="text-fog">${day}</span>
              ${hours
                ? html`<span class="font-medium tabular-nums">${hours}</span>`
                : html`<span class="inline-flex items-center gap-1.5 text-fog/60">${Icon('dash-circle')} Kullanım yok</span>`}
            </li>
          `,
        )}
      </ul>
    `,
  );

const Classes = (classes) =>
  Block(
    'stars',
    'Dersler',
    html`<div class="flex flex-wrap gap-2">${classes.map((name) => html`<span class="chip text-snow">${name}</span>`)}</div>`,
  );

const Perks = (perks) =>
  Block(
    'check2-circle',
    'Ayrıcalıklar',
    html`
      <ul class="grid gap-2 text-sm">
        ${perks.map((perk) => html`<li class="flex items-start gap-2">${Icon('check2', 'mt-0.5 text-brand-bright')} ${perk}</li>`)}
      </ul>
    `,
  );

/** Paket detayları: saatler, dersler, ayrıcalıklar — hangisi varsa */
export const PackageDetails = (pkg, index = 0) => {
  const blocks = [
    pkg.schedule && Schedule(pkg.schedule),
    pkg.classes && Classes(pkg.classes),
    pkg.perks?.length && Perks(pkg.perks),
  ].filter(Boolean);

  if (!blocks.length) return '';

  return html`
    <section class="surface mt-8 p-5 sm:p-6" aria-labelledby="details-title" ${rise(index)}>
      <h2 id="details-title" class="section-title mb-5">Paket detayları</h2>
      <div class="grid gap-6 md:grid-cols-2">${blocks}</div>
    </section>
  `;
};
