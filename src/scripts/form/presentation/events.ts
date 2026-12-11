import { applyQuantityAction } from './controls';
import type { FormDom } from './dom';

export interface FormHandlers {
  onTypeChange(): void;
  onAttentionChange(): void;
  onActivityChange(activityId: string | null): void;
  onClear(): void;
  onSubmit(): Promise<void>;
}

export function bindFormEvents(dom: FormDom, handlers: FormHandlers): void {
  dom.form.addEventListener('submit', (event) => {
    event.preventDefault();
    void handlers.onSubmit();
  });

  dom.clearButton.addEventListener('click', () => handlers.onClear());
  dom.typeSelect.addEventListener('change', () => handlers.onTypeChange());
  dom.prioritySection.addEventListener('change', () => handlers.onAttentionChange());

  // Delegación: una sola escucha para todas las filas de actividades.
  dom.categories.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest<HTMLButtonElement>('[data-action]');
    const row = button?.closest<HTMLElement>('[data-activity]');
    if (!button || button.disabled || !row) return;

    if (applyQuantityAction(row, button.dataset.action ?? '')) {
      handlers.onActivityChange(row.dataset.activity ?? null);
    }
  });

  dom.categories.addEventListener('change', (event) => {
    if (!(event.target instanceof Element)) return;
    const row = event.target.closest<HTMLElement>('[data-activity]');
    handlers.onActivityChange(row?.dataset.activity ?? null);
  });
}
