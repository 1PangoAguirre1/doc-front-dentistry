import {
  AMBIENTATION_ID,
  EFFECTIVE_TYPES,
  PRIORITY_TYPES,
  REFERRAL_IDS,
  TREATMENT_CATEGORIES,
} from './constants';
import type { Activity, FormState, Violation } from './types';

export const isEffective = (typeId: string): boolean =>
  EFFECTIVE_TYPES.has(typeId);

export const isPriority = (typeId: string): boolean =>
  PRIORITY_TYPES.has(typeId);

export function isAmbientation(state: FormState): boolean {
  return state.activities.some((a) => a.id === AMBIENTATION_ID && a.selected);
}

export function hasReferral(state: FormState): boolean {
  return state.activities.some(
    (a) => REFERRAL_IDS.includes(a.id) && a.selected,
  );
}

/** Categorías que quedan bloqueadas por el estado actual. */
export function getBlockedCategories(state: FormState): string[] {
  return isAmbientation(state) ? TREATMENT_CATEGORIES : [];
}

/** Tratamientos seleccionados que Ambientación vuelve incompatibles. */
export function getTreatmentsToClear(state: FormState): Activity[] {
  if (!isAmbientation(state)) return [];

  return state.activities.filter(
    (a) =>
      a.selected &&
      a.id !== AMBIENTATION_ID &&
      TREATMENT_CATEGORIES.includes(a.categoryId),
  );
}

const MESSAGES: Record<Violation['code'], string> = {
  PROVISIONAL_NEEDS_REFERRAL:
    'Debes seleccionar al menos una remisión (cirugía, endodoncia u odontopediatría).',
  AMBIENTATION_NEEDS_REFERRAL:
    'Ambientación a la consulta: debes seleccionar al menos una remisión.',
  AMBIENTATION_BLOCKS_TREATMENTS:
    'La ambientación a la consulta no permite tratamientos odontológicos.',
};

/** Única fuente de reglas: la usan el aviso en vivo y la validación del submit. */
export function getViolations(state: FormState): Violation[] {
  if (!isEffective(state.typeId)) return [];

  const codes: Violation['code'][] = [];
  const referral = hasReferral(state);
  const ambientation = isAmbientation(state);

  if (state.provisional && !referral) codes.push('PROVISIONAL_NEEDS_REFERRAL');
  if (ambientation && !referral) codes.push('AMBIENTATION_NEEDS_REFERRAL');
  if (getTreatmentsToClear(state).length > 0) {
    codes.push('AMBIENTATION_BLOCKS_TREATMENTS');
  }

  return codes.map((code) => ({ code, message: MESSAGES[code] }));
}