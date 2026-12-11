import { MESSAGES } from '../../messages';
import { STYLES } from '../styles';
import type { ActivityControl } from './types';

const getSelect = (row: HTMLElement) => row.querySelector<HTMLSelectElement>('select');

export const selectControl: ActivityControl = {
  create({ elementId, activity }) {
    const select = document.createElement('select');
    select.id = elementId;
    select.className = STYLES.select;
    select.disabled = true;
    select.setAttribute('aria-label', activity.name);

    const empty = document.createElement('option');
    empty.value = '';
    empty.textContent = MESSAGES.selectNone;
    select.append(empty);

    for (const option of activity.options ?? []) {
      const element = document.createElement('option');
      element.value = option.value;
      element.textContent = option.label;
      select.append(element);
    }
    return select;
  },

  read(row, identity) {
    const select = getSelect(row);
    const value = select?.value ?? '';
    return {
      ...identity,
      control: 'select',
      value,
      selected: value !== '',
      label: select?.selectedOptions[0]?.textContent?.trim() ?? undefined,
    };
  },

  reset(row) {
    const select = getSelect(row);
    if (select) select.value = '';
  },

  setEnabled(row, enabled) {
    const select = getSelect(row);
    if (select) select.disabled = !enabled;
  },
};
