import { MESSAGES } from '../messages';
import { getCategoryTitle, type CategoryId } from './catalog-policy';
import type { Activity } from './types';

function describe(activity: Activity): string {
  switch (activity.control) {
    case 'quantity':
      return `${activity.name} (${activity.value})`;
    case 'select':
      return activity.label
        ? `${activity.name}: ${activity.label}`
        : activity.name;
    case 'toggle':
      return activity.name;
  }
}

export function buildSummary(activities: readonly Activity[]): string {
  const selected = activities.filter((activity) => activity.selected);
  if (selected.length === 0) return MESSAGES.summaryEmpty;

  const byCategory = new Map<CategoryId, string[]>();
  let total = 0;

  for (const activity of selected) {
    total += activity.control === 'quantity' ? activity.value : 1;

    const list = byCategory.get(activity.categoryId) ?? [];
    list.push(describe(activity));
    byCategory.set(activity.categoryId, list);
  }

  const details = Array.from(
    byCategory,
    ([id, list]) => `${getCategoryTitle(id)}: ${list.join(', ')}`,
  ).join(' | ');

  return MESSAGES.summaryMarked(total, details);
}
