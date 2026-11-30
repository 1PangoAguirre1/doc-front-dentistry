import type { Activity, ControlType } from './types';

const rows = Array.from(
  document.querySelectorAll<HTMLElement>('[data-activity][data-control]'),
);

const rowsById = new Map(rows.map((row) => [row.dataset.activity ?? '', row]));

// ---------- Cantidad ----------

function getQuantityOutput(row: HTMLElement) {
  return row.querySelector<HTMLOutputElement>('[data-quantity]');
}

function getQuantity(row: HTMLElement): number {
  return Number(getQuantityOutput(row)?.dataset.quantity ?? 0);
}

function setQuantity(row: HTMLElement, quantity: number): void {
  const output = getQuantityOutput(row);
  if (!output) return;

  output.value = String(quantity);
  output.textContent = String(quantity);
  output.dataset.quantity = String(quantity);

  const decrease = row.querySelector<HTMLButtonElement>(
    '[data-action="decrease"]',
  );
  if (decrease) decrease.disabled = quantity === 0;
}

export function changeQuantity(row: HTMLElement, delta: number): void {
  setQuantity(row, Math.max(0, getQuantity(row) + delta));
}

// ---------- Adaptadores por tipo de control ----------

interface ControlAdapter {
  read(row: HTMLElement): Pick<Activity, 'value' | 'selected' | 'label'>;
  reset(row: HTMLElement): void;
}

const checkboxOf = (row: HTMLElement) =>
  row.querySelector<HTMLInputElement>('input[type="checkbox"]');

const selectOf = (row: HTMLElement) =>
  row.querySelector<HTMLSelectElement>('select');

const adapters: Record<ControlType, ControlAdapter> = {
  quantity: {
    read(row) {
      const quantity = getQuantity(row);
      return { value: quantity, selected: quantity > 0 };
    },
    reset(row) {
      setQuantity(row, 0);
    },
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

// ---------- API pública ----------

export function getRowFromTarget(target: HTMLElement): HTMLElement | null {
  return target.closest<HTMLElement>('[data-activity]');
}

/** Lee todas las actividades (seleccionadas o no) como datos planos. */
export function readActivities(): Activity[] {
  return rows.map((row) => ({
    id: row.dataset.activity ?? '',
    categoryId: categoryOf(row),
    name: row.dataset.name ?? 'Actividad',
    control: controlOf(row),
    ...adapters[controlOf(row)].read(row),
  }));
}

/** Reinicia las actividades indicadas, o todas si no se pasa lista. */
export function resetActivities(ids?: string[]): void {
  const targets = ids
    ? ids.map((id) => rowsById.get(id)).filter((row): row is HTMLElement => !!row)
    : rows;

  for (const row of targets) {
    adapters[controlOf(row)].reset(row);
  }
}

/** Habilita o bloquea los controles según la categoría y actividad. */
export function setActivitiesEnabled(
  isEnabled: (categoryId: string, activityId: string) => boolean,
): void {
  for (const row of rows) {
    const enabled = isEnabled(
      categoryOf(row),
      row.dataset.activity ?? '',
    );

    row
      .querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>(
        'input, select, button',
      )
      .forEach((control) => {
        control.disabled = !enabled;
      });

    // El botón de disminuir también depende de la cantidad.
    const decrease = row.querySelector<HTMLButtonElement>(
      '[data-action="decrease"]',
    );

    if (decrease) {
      decrease.disabled = !enabled || getQuantity(row) === 0;
    }
  }
}