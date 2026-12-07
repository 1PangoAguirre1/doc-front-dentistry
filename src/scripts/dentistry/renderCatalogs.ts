
import { CATEGORIES } from './constants';
import type { Catalogs, CatalogActivity } from '../../lib/api/types/catalog';

const CHECK_CHIP_CLASS =
  'inline-flex cursor-pointer items-center gap-2 border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 transition hover:border-sky-400 hover:bg-sky-50 has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 has-[:checked]:font-semibold has-[:checked]:text-teal-800';

const STEP_BUTTON_CLASS =
  'h-8 w-8 rounded border border-slate-200 bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40';

function createCheckChip(
  id: number,
  name: string,
  value: string,
  label: string,
  shape: 'lg' | 'full' = 'lg',
): HTMLLabelElement {
  const container = document.createElement('label');
  container.className = [
    CHECK_CHIP_CLASS,
    shape === 'full' ? 'rounded-full py-1.5' : 'rounded-lg py-2',
  ].join(' ');

  const input = document.createElement('input');
  input.type = 'checkbox';
  input.id = String(id);
  input.name = name;
  input.value = value;
  input.className = 'accent-teal-600';

  container.append(input, document.createTextNode(label));

  return container;
}

function createActivityRow(
  categoryId: string,
  activity: CatalogActivity,
): HTMLDivElement {
  const { id, name, options } = activity;
  const control = activity.control ?? 'quantity';
  const activityId = `${categoryId}-${id}`;

  const row = document.createElement('div');
  row.className =
    'flex min-h-12 items-center justify-between gap-3 border-b border-slate-100 py-2';

  row.dataset.activity = activityId;
  row.dataset.control = control;
  row.dataset.name = name;

  const title = document.createElement('span');
  title.className = 'text-sm font-medium text-slate-700';
  title.textContent = name;

  row.append(title);

  if (control === 'quantity') {
    const container = document.createElement('div');
    container.className = 'flex items-center gap-2';

    const decrease = document.createElement('button');
    decrease.type = 'button';
    decrease.className = STEP_BUTTON_CLASS;
    decrease.dataset.action = 'decrease';
    decrease.disabled = true;
    decrease.setAttribute('aria-label', `Disminuir ${name}`);
    decrease.textContent = '−';

    const output = document.createElement('output');
    output.id = activityId;
    output.dataset.quantity = '0';
    output.className = 'min-w-6 text-center font-semibold';
    output.textContent = '0';

    const increase = document.createElement('button');
    increase.type = 'button';
    increase.className = STEP_BUTTON_CLASS;
    increase.dataset.action = 'increase';
    increase.disabled = true;
    increase.setAttribute('aria-label', `Aumentar ${name}`);
    increase.textContent = '+';

    container.append(decrease, output, increase);
    row.append(container);
  }

  if (control === 'toggle') {
    const label = document.createElement('label');
    label.className = 'flex items-center gap-2 text-sm';

    const checkbox = document.createElement('input');
    checkbox.id = activityId;
    checkbox.type = 'checkbox';
    checkbox.disabled = true;
    checkbox.setAttribute('aria-label', name);
    checkbox.className = 'h-4 w-4 accent-teal-600';

    const text = document.createElement('span');
    text.textContent = activity.toggleLabel ?? 'Sí';

    label.append(checkbox, text);
    row.append(label);
  }

  if (control === 'select') {
    const select = document.createElement('select');
    select.id = activityId;
    select.disabled = true;
    select.setAttribute('aria-label', name);
    select.className =
      'max-w-32 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-sm disabled:opacity-50';

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'No aplica';
    select.append(defaultOption);

    for (const option of options ?? []) {
      const element = document.createElement('option');
      element.value = option.value;
      element.textContent = option.label;
      select.append(element);
    }

    row.append(select);
  }

  return row;
}

export function renderCatalogs(catalogs: Catalogs): void {
  const typeSelect = document.querySelector<HTMLSelectElement>('#tipo')!;
  const diagnosisList = document.querySelector<HTMLDataListElement>('#cie')!;
  const priorityOptions = document.querySelector<HTMLDivElement>('#priority-options')!;
  const riskOptions = document.querySelector<HTMLDivElement>('#risk-options')!;
  const categoriesContainer = document.querySelector<HTMLDivElement>('#cats')!;

  for (const item of catalogs['consultation-types']) {
    const option = document.createElement('option');
    option.value = String(item.id);
    option.textContent = item.name;
    typeSelect.append(option);
  }

  for (const item of catalogs.cie10) {
    const option = document.createElement('option');
    option.value = item.name;
    option.dataset.id = String(item.id);
    diagnosisList.append(option);
  }

  for (const item of catalogs.priority) {
    priorityOptions.append(
      createCheckChip(
        item.id,
        'atencionPrioritaria',
        String(item.id),
        item.name,
      ),
    );
  }

  for (const item of catalogs['risk-management']) {
    riskOptions.append(
      createCheckChip(
        item.id,
        'gestionRiesgo',
        String(item.id),
        item.name,
        'full',
      ),
    );
  }

  for (const category of CATEGORIES) {
    const details = document.createElement('details');
    details.className =
      'overflow-hidden rounded-lg border border-slate-200 bg-white';
    details.dataset.category = category.id;

    const summary = document.createElement('summary');
    summary.className =
      'cursor-pointer bg-sky-50 px-4 py-3 font-semibold text-sky-800';
    summary.textContent = category.title;

    const activitiesContainer = document.createElement('div');
    activitiesContainer.className =
      'grid grid-cols-1 gap-x-6 px-4 sm:grid-cols-2';

    const activities = catalogs[category.id as keyof Catalogs];

    for (const activity of activities) {
      activitiesContainer.append(
        createActivityRow(category.id, activity),
      );
    }

    details.append(summary, activitiesContainer);
    categoriesContainer.append(details);
  }
}
