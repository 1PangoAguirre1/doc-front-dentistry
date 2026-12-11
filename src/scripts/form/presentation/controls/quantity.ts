import { MESSAGES } from '../../messages';
import { STYLES } from '../styles';
import type { ActivityControl } from './types';

const QUANTITY_STEPS: Readonly<Record<string, number>> = {
  increase: 1,
  decrease: -1,
};

const getOutput = (row: HTMLElement) =>
  row.querySelector<HTMLOutputElement>('[data-quantity]');
const getButton = (row: HTMLElement, action: string) =>
  row.querySelector<HTMLButtonElement>(`[data-action="${action}"]`);

const getQuantity = (row: HTMLElement): number =>
  Number(getOutput(row)?.dataset.quantity ?? 0);

/** "−" sólo está activo si la fila está habilitada y hay algo que restar. */
function syncDecrease(row: HTMLElement): void {
  const decrease = getButton(row, 'decrease');
  const increase = getButton(row, 'increase');
  if (decrease && increase) {
    decrease.disabled = increase.disabled || getQuantity(row) === 0;
  }
}

function setQuantity(row: HTMLElement, quantity: number): void {
  const output = getOutput(row);
  if (!output) return;

  output.dataset.quantity = String(quantity);
  output.textContent = String(quantity);
  syncDecrease(row);
}

function createStepButton(action: string, symbol: string, label: string) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.action = action;
  button.className = STYLES.stepButton;
  button.textContent = symbol;
  button.setAttribute('aria-label', label);
  button.disabled = true;
  return button;
}

/** Devuelve true si la acción era de cantidad y se aplicó. */
export function applyQuantityAction(row: HTMLElement, action: string): boolean {
  const step = QUANTITY_STEPS[action];
  if (step === undefined) return false;

  setQuantity(row, Math.max(0, getQuantity(row) + step));
  return true;
}

export const quantityControl: ActivityControl = {
  create({ elementId, activity }) {
    const container = document.createElement('div');
    container.className = 'flex items-center gap-2';

    const output = document.createElement('output');
    output.id = elementId;
    output.className = STYLES.quantity;
    output.dataset.quantity = '0';
    output.textContent = '0';

    container.append(
      createStepButton('decrease', '−', MESSAGES.decrease(activity.name)),
      output,
      createStepButton('increase', '+', MESSAGES.increase(activity.name)),
    );
    return container;
  },

  read(row, identity) {
    const quantity = getQuantity(row);
    return { ...identity, control: 'quantity', value: quantity, selected: quantity > 0 };
  },

  reset(row) {
    setQuantity(row, 0);
  },

  setEnabled(row, enabled) {
    const increase = getButton(row, 'increase');
    if (increase) increase.disabled = !enabled;
    syncDecrease(row);
  },
};
