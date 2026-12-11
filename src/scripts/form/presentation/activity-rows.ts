import { isCategoryId, type CategoryId } from '../domain/catalog-policy';
import type { ControlType } from '../domain/types';
import { isControlType } from './controls';

export interface ActivityRow {
  element: HTMLElement;
  id: string;
  categoryId: CategoryId;
  name: string;
  control: ControlType;
}

/** Lee las filas vivas del DOM (sin cachés que queden desactualizadas). */
export function listRows(container: HTMLElement): ActivityRow[] {
  const rows: ActivityRow[] = [];

  for (const element of container.querySelectorAll<HTMLElement>('[data-activity]')) {
    const { activity, category, control, name } = element.dataset;
    if (!activity || !category || !control) continue;
    if (!isCategoryId(category) || !isControlType(control)) continue;

    rows.push({ element, id: activity, categoryId: category, name: name ?? activity, control });
  }

  return rows;
}
