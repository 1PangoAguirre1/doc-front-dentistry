
import { controlledCheckbox } from './dom-and-catalogs';
import { CATEGORY_NAMES, TREATMENT_CATEGORIES } from './constants';
import type { Activity, FormState, Violation } from './types';

function normalizeName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

const EFFECTIVE_TYPES = new Set([
  'tratamiento o pyp',
  'historia valoracion diagnostica',
  'prioritaria programada',
  'prioritaria no programada',
  'espontanea',
]);

const PRIORITY_TYPES = new Set([
  'prioritaria programada',
  'prioritaria no programada',
]);

export const isEffective = (typeName: string): boolean =>
  EFFECTIVE_TYPES.has(normalizeName(typeName));

export const isPriority = (typeName: string): boolean =>
  PRIORITY_TYPES.has(normalizeName(typeName));

export const isAmbientationActivity = (
  categoryId: string,
  activityName: string,
): boolean =>
  categoryId === 'procedures' &&
  normalizeName(activityName) === 'ambientacion a la consulta';

export const isAmbientation = (state: FormState): boolean =>
  state.activities.some(
    (activity) =>
      activity.selected &&
      isAmbientationActivity(activity.categoryId, activity.name),
  );

export const hasReferral = (state: FormState): boolean =>
  state.activities.some(
    (activity) =>
      activity.categoryId === 'referral' && activity.selected,
  );

export const getBlockedCategories = (state: FormState): string[] =>
  isAmbientation(state) ? TREATMENT_CATEGORIES : [];

export function getTreatmentsToClear(state: FormState): Activity[] {
  if (!isAmbientation(state)) return [];

  return state.activities.filter(
    (activity) =>
      activity.selected &&
      !isAmbientationActivity(activity.categoryId, activity.name) &&
      TREATMENT_CATEGORIES.includes(activity.categoryId),
  );
}

const VIOLATION_MESSAGES: Record<Violation['code'], string> = {
  AMBIENTATION_NEEDS_REFERRAL:
    'Ambientación a la consulta: debes seleccionar al menos una remisión.',
  AMBIENTATION_BLOCKS_TREATMENTS:
    'La ambientación a la consulta no permite tratamientos odontológicos.',
};

export function getViolations(state: FormState): Violation[] {
  if (!isEffective(state.typeName)) return [];

  const codes: Violation['code'][] = [];

  if (isAmbientation(state) && !hasReferral(state)) {
    codes.push('AMBIENTATION_NEEDS_REFERRAL');
  }

  if (getTreatmentsToClear(state).length > 0) {
    codes.push('AMBIENTATION_BLOCKS_TREATMENTS');
  }

  return codes.map((code) => ({
    code,
    message: VIOLATION_MESSAGES[code],
  }));
}

export function buildSummary(state: FormState): string {
  const selected = state.activities.filter((activity) => activity.selected);

  if (selected.length === 0) {
    return 'Sin procedimientos marcados aún.';
  }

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
    .map(
      ([id, list]) =>
        `${CATEGORY_NAMES[id] ?? id}: ${list.join(', ')}`,
    )
    .join(' | ');

  return `Marcado (${total}): ${details}`;
}

function checkedValues(name: string): string[] {
  return Array.from(
    document.querySelectorAll<HTMLInputElement>(
      `input[name="${name}"]:checked`,
    ),
  ).map((input) => input.value);
}

function valueOf(selector: string): string | undefined {
  return document
    .querySelector<HTMLInputElement>(selector)
    ?.value.trim();
}

function resolveDiagnosisId(): number | null {
  const rawValue = valueOf('#dx');

  if (!rawValue) return null;

  for (const option of document.querySelectorAll<HTMLOptionElement>(
    '#cie option',
  )) {
    if (option.value === rawValue) {
      return Number(option.dataset.id ?? rawValue);
    }
  }

  return Number(rawValue);
}

export function buildPayload(state: FormState) {
  return {
    patient: {
      identification: valueOf('#cc'),
      name: valueOf('#nombre'),
    },
    attention: {
      consultationTypeId: Number(state.typeId),
      diagnosisId: resolveDiagnosisId(),
      priority: checkedValues('atencionPrioritaria'),
      riskManagement: checkedValues('gestionRiesgo'),
      controlled: controlledCheckbox.checked,
    },
    activities: state.activities
      .filter((activity) => activity.selected)
      .map(({ categoryId, id, name, value }) => ({
        category: categoryId,
        activityId: id,
        name,
        value,
      })),
  };
}
