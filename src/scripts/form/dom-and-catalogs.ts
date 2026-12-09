import type { CatalogActivity, Catalogs } from '../../lib/api/types/catalog';
import { CATEGORIES, REQUIRED_FIELDS } from './constants';
import type { Activity, ControlType } from './types';

function el<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Elemento no encontrado: ${selector}`);
  return element;
}

export const form = el<HTMLFormElement>('form');
export const typeSelect = el<HTMLSelectElement>('#tipo');
export const attentionFields = el<HTMLFieldSetElement>('#datos');
export const diagnosisInput = el<HTMLInputElement>('#dx');
export const prioritySection = el<HTMLFieldSetElement>('#priority-section');
export const priorityCheckboxes = document.querySelectorAll<HTMLInputElement>(
  'input[name="atencionPrioritaria"]',
);
export const riskCheckboxes = document.querySelectorAll<HTMLInputElement>(
  'input[name="gestionRiesgo"]',
);
export const categoriesContainer = el<HTMLElement>('#cats');
export const lockMessage = el<HTMLElement>('#lockmsg');
export const businessRules = el<HTMLElement>('#business-rules');
export const summaryOutput = el<HTMLElement>('#res');
export const message = el<HTMLElement>('#msg');
export const clearButton = el<HTMLButtonElement>('#limpiar');
export const controlledCheckbox = el<HTMLInputElement>('#ctrl');

// ---------- Catálogos y filas ----------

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
  const control: ControlType = activity.control ?? 'quantity';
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
  } else if (control === 'toggle') {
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
  } else if (control === 'select') {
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
  const diagnosisList = el<HTMLDataListElement>('#cie');
  const priorityOptions = el<HTMLDivElement>('#priority-options');
  const riskOptions = el<HTMLDivElement>('#risk-options');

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
      createCheckChip(item.id, 'atencionPrioritaria', String(item.id), item.name),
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
      activitiesContainer.append(createActivityRow(category.id, activity));
    }

    details.append(summary, activitiesContainer);
    categoriesContainer.append(details);
  }

  refreshActivityCache();
}

// ---------- Controles y cantidades ----------

let rows: HTMLElement[] = [];
let rowsById = new Map<string, HTMLElement>();

export function refreshActivityCache(): void {
  rows = Array.from(
    document.querySelectorAll<HTMLElement>('[data-activity][data-control]'),
  );
  rowsById = new Map(rows.map((row) => [row.dataset.activity ?? '', row]));
}

const getQuantityOutput = (row: HTMLElement) =>
  row.querySelector<HTMLOutputElement>('[data-quantity]');

const getQuantity = (row: HTMLElement) =>
  Number(getQuantityOutput(row)?.dataset.quantity ?? 0);

function setQuantity(row: HTMLElement, quantity: number): void {
  const output = getQuantityOutput(row);
  if (!output) return;

  output.value = String(quantity);
  output.textContent = String(quantity);
  output.dataset.quantity = String(quantity);

  const decrease = row.querySelector<HTMLButtonElement>('[data-action="decrease"]');
  if (decrease) decrease.disabled = quantity === 0;
}

export function changeQuantity(row: HTMLElement, delta: number): void {
  setQuantity(row, Math.max(0, getQuantity(row) + delta));
}

const checkboxOf = (row: HTMLElement) =>
  row.querySelector<HTMLInputElement>('input[type="checkbox"]');

const selectOf = (row: HTMLElement) =>
  row.querySelector<HTMLSelectElement>('select');

interface ControlAdapter {
  read(row: HTMLElement): Pick<Activity, 'value' | 'selected' | 'label'>;
  reset(row: HTMLElement): void;
}

const adapters: Record<ControlType, ControlAdapter> = {
  quantity: {
    read(row) {
      const quantity = getQuantity(row);
      return { value: quantity, selected: quantity > 0 };
    },
    reset: (row) => setQuantity(row, 0),
  },
  toggle: {
    read(row) {
      const checked = checkboxOf(row)?.checked ?? false;
      return { value: checked, selected: checked };
    },
    reset(row) {
      const checkbox = checkboxOf(row);
      if (checkbox) checkbox.checked = false;
    },
  },
  select: {
    read(row) {
      const select = selectOf(row);
      const value = select?.value ?? '';
      return {
        value,
        selected: value !== '',
        label: select?.selectedOptions[0]?.textContent?.trim(),
      };
    },
    reset(row) {
      const select = selectOf(row);
      if (select) select.value = '';
    },
  },
};

const controlOf = (row: HTMLElement) => row.dataset.control as ControlType;
const categoryOf = (row: HTMLElement) =>
  row.closest<HTMLElement>('[data-category]')?.dataset.category ?? 'other';

export function getRowFromTarget(target: HTMLElement): HTMLElement | null {
  return target.closest<HTMLElement>('[data-activity]');
}

export function readActivities(): Activity[] {
  return rows.map((row) => ({
    id: row.dataset.activity ?? '',
    categoryId: categoryOf(row),
    name: row.dataset.name ?? 'Actividad',
    control: controlOf(row),
    ...adapters[controlOf(row)].read(row),
  }));
}

export function resetActivities(ids?: string[]): void {
  const targets = ids
    ? ids.map((id) => rowsById.get(id)).filter((row): row is HTMLElement => !!row)
    : rows;

  for (const row of targets) {
    adapters[controlOf(row)].reset(row);
  }
}

export function readConsultationTypeName(): string {
  return typeSelect.selectedOptions[0]?.textContent?.trim() ?? '';
}

export function setActivitiesEnabled(
  isEnabled: (
    categoryId: string,
    activityId: string,
    activityName: string,
  ) => boolean,
): void {
  for (const row of rows) {
    const enabled = isEnabled(
      categoryOf(row),
      row.dataset.activity ?? '',
      row.dataset.name ?? '',
    );

    row
      .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>(
        'input, select, button',
      )
      .forEach((control) => {
        control.disabled = !enabled;
      });

    const decrease = row.querySelector<HTMLButtonElement>(
      '[data-action="decrease"]',
    );

    if (decrease) {
      decrease.disabled = !enabled || getQuantity(row) === 0;
    }
  }
}

// ---------- Mensajes y errores ----------

function setFieldError(id: string, error: string): void {
  const field = document.getElementById(id);
  const errorElement = document.getElementById(`error-${id}`);
  if (!field || !errorElement) return;

  errorElement.textContent = error;
  errorElement.classList.toggle('hidden', !error);
  field.setAttribute('aria-invalid', String(Boolean(error)));
  field.classList.toggle('border-red-500', Boolean(error));
  field.classList.toggle('border-slate-300', !error);
}

export const clearFieldErrors = () =>
  REQUIRED_FIELDS.forEach(({ id }) => setFieldError(id, ''));

export function showMessage(text: string, isError: boolean): void {
  message.textContent = text;
  message.classList.toggle('text-red-600', isError);
  message.classList.toggle('text-teal-700', !isError);
}

export function clearMessage(): void {
  message.textContent = '';
}

export { setFieldError };
