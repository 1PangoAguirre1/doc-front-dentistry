import type {
  CatalogActivity,
  Catalogs,
} from '../../../lib/api/types/catalog';
import { CATEGORIES, type CategoryId } from '../domain/catalog-policy';
import type { ControlType } from '../domain/types';
import { CONTROLS } from './controls';
import type { FormDom } from './dom';
import { INPUT_NAMES } from './selectors';
import { STYLES } from './styles';

type NamedItem = { id: number; name: string };

function activitiesOf(catalogs: Catalogs, categoryId: CategoryId): readonly CatalogActivity[] {
  // Única conversión de tipos: las claves del catálogo coinciden con los ids de categoría.
  const items: unknown = (catalogs as unknown as Record<string, unknown>)[categoryId];
  if (Array.isArray(items)) return items as CatalogActivity[];

  console.warn(`El catálogo no trae la categoría "${categoryId}".`);
  return [];
}

function createActivityRow(categoryId: CategoryId, activity: CatalogActivity): HTMLElement {
  const control: ControlType = activity.control ?? 'quantity';
  const activityId = `${categoryId}-${activity.id}`;

  const row = document.createElement('div');
  row.className = STYLES.row;
  row.dataset.activity = activityId;
  row.dataset.category = categoryId;
  row.dataset.control = control;
  row.dataset.name = activity.name;

  const title = document.createElement('span');
  title.className = STYLES.rowTitle;
  title.textContent = activity.name;

  row.append(title, CONTROLS[control].create({ elementId: activityId, activity }));
  return row;
}

function renderCategories(container: HTMLElement, catalogs: Catalogs): void {
  const fragment = document.createDocumentFragment();

  for (const category of CATEGORIES) {
    const details = document.createElement('details');
    details.className = STYLES.categoryDetails;
    details.dataset.category = category.id;

    const summary = document.createElement('summary');
    summary.className = STYLES.categorySummary;
    summary.textContent = category.title;

    const body = document.createElement('div');
    body.className = STYLES.categoryBody;
    body.append(
      ...activitiesOf(catalogs, category.id).map((activity) =>
        createActivityRow(category.id, activity),
      ),
    );

    details.append(summary, body);
    fragment.append(details);
  }

  container.replaceChildren(fragment);
}

function renderChips(
  container: HTMLElement,
  group: string,
  items: readonly NamedItem[],
  shape: 'lg' | 'full' = 'lg',
): void {
  container.replaceChildren(
    ...items.map((item) => {
      const label = document.createElement('label');
      label.className = shape === 'full' ? STYLES.chipFull : STYLES.chipLg;

      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = group;
      input.value = String(item.id);
      input.id = `${group}-${item.id}`; // único: prioridad y riesgo comparten rango de ids
      input.className = STYLES.chipInput;

      const text = document.createElement('span');
      text.textContent = item.name;

      label.append(input, text);
      return label;
    }),
  );
}

export function renderCatalogs(dom: FormDom, catalogs: Catalogs): void {
  dom.typeSelect.append(
    ...catalogs['consultation-types'].map((item: NamedItem) => {
      const option = document.createElement('option');
      option.value = String(item.id);
      option.textContent = item.name;
      return option;
    }),
  );

  dom.diagnosisList.replaceChildren(
    ...catalogs.cie10.map((item: NamedItem) => {
      const option = document.createElement('option');
      option.value = item.name;
      return option;
    }),
  );

  renderChips(dom.priorityOptions, INPUT_NAMES.priority, catalogs.priority);
  renderChips(dom.riskOptions, INPUT_NAMES.risk, catalogs['risk-management'], 'full');
  renderCategories(dom.categories, catalogs);
}
