import {
  resetActivities,
  setActivitiesEnabled,
} from './dom';
import {
  attentionFields,
  businessRules,
  categoriesContainer,
  controlledCheckbox,
  lockMessage,
  priorityCheckboxes,
  prioritySection,
  summaryOutput,
  diagnosisInput,
  riskCheckboxes,
} from './elements';
import {
  getBlockedCategories,
  getTreatmentsToClear,
  getViolations,
  isEffective,
  isPriority,
} from './rules';
import { readState } from './state';
import { buildSummary } from './summary';
import { AMBIENTATION_ID } from './constants';

const CLEARED_NOTICE =
  'Ambientación activada: se eliminaron los tratamientos odontológicos incompatibles que estaban seleccionados.';

// Aviso de "se eliminaron tratamientos". Persiste hasta cambiar tipo/ambientación.
let notice = '';

export function clearNotice(): void {
  notice = '';
}

/** Aplica las reglas que modifican el DOM (limpiezas por tipo / ambientación). */
function applyCleanups(): void {
  const state = readState();

  if (!isEffective(state.typeId)) {
    resetActivities();

    diagnosisInput.value = '';

    priorityCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });

    riskCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });

    controlledCheckbox.checked = false;
    return;
  }

  const ambientationSelected = state.activities.some(
    (activity) =>
      activity.id === AMBIENTATION_ID && activity.selected,
  );

  if (ambientationSelected) {
    // Clear diagnosis.
    diagnosisInput.value = '';

    // Clear priority options.
    priorityCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });

    // Clear risk management options.
    riskCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });
  }

  const toClear = getTreatmentsToClear(state);

  if (toClear.length > 0) {
    resetActivities(toClear.map((a) => a.id));
    notice = CLEARED_NOTICE;
  }
}

export function render(): void {
  applyCleanups();

  const state = readState();
  const hasType = state.typeId !== '';
  const effective = isEffective(state.typeId);

  // Datos de atención
  attentionFields.disabled = !hasType;
  controlledCheckbox.disabled = !hasType;
  // Actividades
  const blocked = getBlockedCategories(state);
  setActivitiesEnabled((categoryId, activityId) =>
    effective &&
    (!blocked.includes(categoryId) || activityId === AMBIENTATION_ID),
  );

  lockMessage.hidden = effective;
  lockMessage.textContent = hasType
    ? 'No aplica para este tipo de consulta'
    : 'Selecciona primero el tipo de consulta';
  categoriesContainer.classList.toggle('opacity-50', !effective);

  // Reglas de negocio y resumen
  const messages = [
    notice,
    ...getViolations(state).map((violation) => violation.message),
  ].filter(Boolean);

  businessRules.textContent = messages.join(' ');
  businessRules.classList.toggle('hidden', messages.length === 0);

  summaryOutput.textContent = buildSummary(state);
}