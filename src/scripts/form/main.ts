
import {
  attentionFields,
  businessRules,
  categoriesContainer,
  changeQuantity,
  clearButton,
  clearFieldErrors,
  clearMessage,
  controlledCheckbox,
  diagnosisInput,
  form,
  getRowFromTarget,
  lockMessage,
  priorityCheckboxes,
  prioritySection,
  readActivities,
  resetActivities,
  riskCheckboxes,
  setActivitiesEnabled,
  setFieldError,
  showMessage,
  summaryOutput,
  typeSelect,
} from './dom-and-catalogs';

import {
  buildPayload,
  buildSummary,
  getBlockedCategories,
  getTreatmentsToClear,
  getViolations,
  isAmbientation,
  isAmbientationActivity,
  isEffective,
} from './rules-and-summary';

import type { FormState } from './types';

import { REQUIRED_FIELDS } from './constants';

const API_URL = '/api/records/';

const CLEARED_NOTICE =
  'Ambientación activada: se eliminaron los tratamientos odontológicos incompatibles que estaban seleccionados.';

let notice = '';

const clearNotice = () => {
  notice = '';
};

function readState(): FormState {
  return {
    typeId: typeSelect.value,
    typeName: typeSelect.selectedOptions[0]?.textContent?.trim() ?? '',
    activities: readActivities(),
  };
}

function uncheckAll(inputs: NodeListOf<HTMLInputElement>): void {
  inputs.forEach((input) => {
    input.checked = false;
  });
}

function applyCleanups(): void {
  const state = readState();

  if (!isEffective(state.typeName)) {
    resetActivities();
    diagnosisInput.value = '';
    uncheckAll(priorityCheckboxes);
    uncheckAll(riskCheckboxes);
    controlledCheckbox.checked = false;
    return;
  }

  if (isAmbientation(state)) {
    diagnosisInput.value = '';
    uncheckAll(priorityCheckboxes);
    uncheckAll(riskCheckboxes);
  }

  const toClear = getTreatmentsToClear(state);

  if (toClear.length > 0) {
    resetActivities(toClear.map((activity) => activity.id));
    notice = CLEARED_NOTICE;
  }
}

function validate(state: FormState): boolean {
  clearFieldErrors();

  const errors: string[] = [];
  let firstInvalid: HTMLElement | null = null;

  for (const { id, label } of REQUIRED_FIELDS) {
    const field = document.getElementById(id) as
      | HTMLInputElement
      | HTMLSelectElement
      | null;

    if (!field || !field.value.trim()) {
      const error = `${label} es obligatorio.`;
      setFieldError(id, error);
      errors.push(error);
      firstInvalid ??= field;
    }
  }

  errors.push(
    ...getViolations(state).map((violation) => violation.message),
  );

  if (errors.length > 0) {
    showMessage(errors.map((error) => `• ${error}`).join(' '), true);
    firstInvalid?.focus();
    return false;
  }

  showMessage('Validaciones correctas.', false);
  return true;
}

function render(): void {
  applyCleanups();

  const state = readState();
  const hasType = state.typeId !== '';
  const effective = isEffective(state.typeName);

  attentionFields.disabled = !hasType;
  controlledCheckbox.disabled = !hasType;

  const blocked = getBlockedCategories(state);

  setActivitiesEnabled((categoryId, activityId) => {
    const activity = state.activities.find(
      (item) => item.id === activityId,
    );

    const isAmbientation = isAmbientationActivity(
      categoryId,
      activity?.name ?? '',
    );

    return effective && (!blocked.includes(categoryId) || isAmbientation);
  });

  lockMessage.hidden = effective;
  lockMessage.textContent = hasType
    ? 'No aplica para este tipo de consulta'
    : 'Selecciona primero el tipo de consulta';

  categoriesContainer.classList.toggle('opacity-50', !effective);

  const messages = [
    notice,
    ...getViolations(state).map((violation) => violation.message),
  ].filter(Boolean);

  businessRules.textContent = messages.join(' ');
  businessRules.classList.toggle('hidden', messages.length === 0);
  summaryOutput.textContent = buildSummary(state);
}

function resetAll(): void {
  form.reset();
  resetActivities();
  clearFieldErrors();
  clearMessage();
  clearNotice();
  render();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const state = readState();

  if (!validate(state)) return;

  const payload = buildPayload(state);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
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

    const errMessage =
      error instanceof Error
        ? error.message
        : 'No fue posible conectar con el servidor.';

    showMessage(errMessage, true);
  }
});

clearButton.addEventListener('click', resetAll);

typeSelect.addEventListener('change', () => {
  clearNotice();
  render();
});

prioritySection.addEventListener('change', render);

categoriesContainer.addEventListener('click', (event) => {
  if (!(event.target instanceof HTMLElement)) return;

  const button = event.target.closest<HTMLButtonElement>('[data-action]');

  if (!button || button.disabled) return;

  const row = getRowFromTarget(button);

  if (!row) return;

  if (button.dataset.action === 'increase') {
    changeQuantity(row, 1);
  }

  if (button.dataset.action === 'decrease') {
    changeQuantity(row, -1);
  }

  render();
});

categoriesContainer.addEventListener('change', (event) => {
  if (!(event.target instanceof HTMLElement)) return;

  const row = getRowFromTarget(event.target);

  if (
    row &&
    isAmbientationActivity(
      row.closest<HTMLElement>('[data-category]')?.dataset.category ?? '',
      row.dataset.name ?? '',
    )
  ) {
    clearNotice();
  }

  render();
});

render();
