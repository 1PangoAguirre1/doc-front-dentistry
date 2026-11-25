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

    riskCheckboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });

    controlledCheckbox.checked = false;
    return;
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

  // Atención prioritaria (solo tipos 3 y 4)
  const priority = isPriority(state.typeId);
  prioritySection.hidden = !priority;

  if (!priority) {
    prioritySection
      .querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
      .forEach((input) => {
        input.checked = false;
      });
  }

  // Actividades
  const blocked = getBlockedCategories(state);
  setActivitiesEnabled((categoryId) => effective && !blocked.includes(categoryId));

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