import { paths } from '../config/routes.js';
import { html, rise } from '../core/dom.js';
import { Breadcrumb } from '../components/breadcrumb.js';
import { PackageDetails } from '../components/package-details.js';
import { PackageHero } from '../components/package-hero.js';
import { PlanCard } from '../components/plan-card.js';
import { Steps } from '../components/steps.js';
import { bestValuePlan, findPackage } from '../services/catalog.js';
import { NotFoundView } from './not-found-view.js';

/** 2. adım — seçilen paketin süreleri */
export const PlansView = {
  key: ({ packageId }) => `plans:${packageId}`,
  title: ({ packageId }) => findPackage(packageId)?.name,

  render({ packageId }) {
    const pkg = findPackage(packageId);
    if (!pkg) return NotFoundView.render();

    const best = bestValuePlan(pkg);
    return html`
      ${Breadcrumb([{ label: 'Paketler', path: paths.home() }, { label: pkg.name }])}
      ${PackageHero(pkg)}

      <section class="mt-8" aria-labelledby="plans-title">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3" ${rise(2)}>
          <h2 id="plans-title" class="section-title">Süre seç</h2>
          ${Steps({ current: 1, className: 'max-sm:hidden' })}
        </div>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          ${pkg.plans.map((plan, i) => PlanCard({ pkg, plan, isBest: plan === best, index: i + 3 }))}
        </div>
      </section>

      ${PackageDetails(pkg, pkg.plans.length + 3)}
    `;
  },
};
