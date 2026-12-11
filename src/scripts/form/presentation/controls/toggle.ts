import { MESSAGES } from '../../messages';
import { STYLES } from '../styles';
import type { ActivityControl } from './types';

const getCheckbox = (row: HTMLElement) =>
  row.querySelector<HTMLInputElement>('input[type="checkbox"]');

export const toggleControl: ActivityControl = {
  create({ elementId, activity }) {
    const label = document.createElement('label');
    label.className = STYLES.toggleLabel;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = elementId;
    checkbox.disabled = true;
    checkbox.className = STYLES.toggleInput;
    checkbox.setAttribute('aria-label', activity.name);

    const text = document.createElement('span');
    text.textContent = activity.toggleLabel ?? MESSAGES.toggleYes;

    label.append(checkbox, text);
    return label;
  },

  read(row, identity) {
    const checked = getCheckbox(row)?.checked ?? false;
    return { ...identity, control: 'toggle', value: checked, selected: checked };
  },

  reset(row) {
    const checkbox = getCheckbox(row);
    if (checkbox) checkbox.checked = false;
  },

  setEnabled(row, enabled) {
    const checkbox = getCheckbox(row);
    if (checkbox) checkbox.disabled = !enabled;
  },
};
