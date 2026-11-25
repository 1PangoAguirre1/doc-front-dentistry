import { readActivities } from './dom';
import { provisionalCheckbox, typeSelect } from './elements';
import type { FormState } from './types';

export function readState(): FormState {
  return {
    typeId: typeSelect.value,
    provisional: provisionalCheckbox.checked,
    activities: readActivities(),
  };
}