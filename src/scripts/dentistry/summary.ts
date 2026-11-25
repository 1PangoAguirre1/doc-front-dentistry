import { CATEGORY_NAMES } from './constants';
import type { FormState } from './types';

export function buildSummary(state: FormState): string {
  const selected = state.activities.filter((a) => a.selected);

  if (selected.length === 0) return 'Sin procedimientos marcados aún.';

  const byCategory = new Map<string, string[]>();
  let total = 0;

  for (const activity of selected) {
    let detail = activity.name;

    if (activity.control === 'quantity') {
      total += Number(activity.value);
      detail = `${activity.name} (${activity.value})`;
    } else {
      total += 1;
      if (activity.control === 'select' && activity.label) {
        detail = `${activity.name}: ${activity.label}`;
      }
    }

    const list = byCategory.get(activity.categoryId) ?? [];
    list.push(detail);
    byCategory.set(activity.categoryId, list);
  }

  const details = Array.from(byCategory.entries())
    .map(([id, list]) => `${CATEGORY_NAMES[id] ?? id}: ${list.join(', ')}`)
    .join(' | ');

  return `Marcado (${total}): ${details}`;
}