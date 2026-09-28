/**
 * Route adı → görünüm eşlemesi (bkz. config/routes.js).
 *
 * Her görünüm şu arayüzü uygular:
 *   render(params)        → HTML (zorunlu)
 *   key(params)           → aynı "sayfa" mı? (aynıysa update denenir)
 *   update(root, params)  → sayfayı yeniden çizmeden günceller, başarıda true
 *   title(params)         → sekme başlığı
 *   actions               → { [data-action]: handler } tıklama işleyicileri
 */
import { DiscountsView } from './discounts-view.js';
import { NotFoundView } from './not-found-view.js';
import { PackagesView } from './packages-view.js';
import { PlansView } from './plans-view.js';
import { TableView } from './table-view.js';

export const VIEWS = Object.freeze({
  packages: PackagesView,
  plans: PlansView,
  discounts: DiscountsView,
  table: TableView,
  'not-found': NotFoundView,
});
