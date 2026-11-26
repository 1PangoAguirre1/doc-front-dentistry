import { readActivities } from './dom';
import { priorityCheckboxes, typeSelect } from './elements';
import type { FormState } from './types';

function hasPrioritySelected(): boolean {
  return Array.from(priorityCheckboxes).some((checkbox) => checkbox.checked);
}

export function readState(): FormState {
  return {
    typeId: typeSelect.value,
    provisional: hasPrioritySelected(),
    activities: readActivities(),
  };
}