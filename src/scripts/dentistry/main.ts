import { AMBIENTATION_ID } from './constants';
import { changeQuantity, getRowFromTarget, resetActivities } from './dom';
import {
  categoriesContainer,
  clearButton,
  form,
  provisionalCheckbox,
  typeSelect,
} from './elements';
import { buildPayload } from './payload';
import { clearNotice, render } from './render';
import { readState } from './state';
import {
  clearFieldErrors,
  clearMessage,
  showMessage,
  validate,
} from './validation';

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const state = readState();
  if (!validate(state)) return;

  const payload = buildPayload(state);

  // Simulación del envío
  console.log('Datos preparados para enviar a la API:', payload);
  console.log('JSON generado:', JSON.stringify(payload, null, 2));

  showMessage(
    'Guardado simulado correctamente. Los datos están preparados para enviarse a la API.',
    false,
  );
  form.reset();
});

clearButton.addEventListener('click', () => {
  form.reset();
  resetActivities();
  clearFieldErrors();
  clearMessage();
  clearNotice();
  render();
});

typeSelect.addEventListener('change', () => {
  clearNotice();
  render();
});

provisionalCheckbox.addEventListener('change', render);

// Cantidades (+ / -)
categoriesContainer.addEventListener('click', (event) => {
  if (!(event.target instanceof HTMLElement)) return;

  const button = event.target.closest<HTMLButtonElement>('[data-action]');
  if (!button || button.disabled) return;

  const row = getRowFromTarget(button);
  if (!row) return;

  if (button.dataset.action === 'increase') changeQuantity(row, 1);
  if (button.dataset.action === 'decrease') changeQuantity(row, -1);

  render();
});

// Toggles y selects
categoriesContainer.addEventListener('change', (event) => {
  if (!(event.target instanceof HTMLElement)) return;

  // Al activar/desactivar Ambientación se descarta el aviso anterior
  if (getRowFromTarget(event.target)?.dataset.activity === AMBIENTATION_ID) {
    clearNotice();
  }

  render();
});

// Estado inicial
render();