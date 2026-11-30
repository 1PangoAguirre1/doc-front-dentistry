
import { AMBIENTATION_ID } from './constants';
import { changeQuantity, getRowFromTarget, resetActivities } from './dom';
import {
  categoriesContainer,
  clearButton,
  form,
  prioritySection,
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

const API_URL = 'http://10.91.15.250:8000/api/records/';

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const state = readState();
  if (!validate(state)) return;

  const payload = buildPayload(state);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Error del backend:', data);
      throw new Error(JSON.stringify(data));
    }

    console.log('Registro guardado:', data);

    showMessage('Registro guardado correctamente.', false);
    form.reset();
    resetActivities();
    render();
  } catch (error) {
    console.error('Error al enviar el registro:', error);

    const message =
      error instanceof Error
        ? error.message
        : 'No fue posible conectar con el servidor.';

    showMessage(message, true);
  }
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

prioritySection.addEventListener('change', render);

// Quantities (+ / -)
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

// Toggles and selects
categoriesContainer.addEventListener('change', (event) => {
  if (!(event.target instanceof HTMLElement)) return;

  if (getRowFromTarget(event.target)?.dataset.activity === AMBIENTATION_ID) {
    clearNotice();
  }

  render();
});

// Initial state
render();
