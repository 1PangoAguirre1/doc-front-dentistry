import { MESSAGES } from '../messages';
import {
  AMBIENTATION_ACTIVITY_ID,
  EFFECTIVE_CONSULTATION_TYPE_IDS,
  isTreatmentCategory,
} from './catalog-policy';
import type {
  ActivityIdentity,
  CleanupPlan,
  FormState,
  Violation,
  ViolationCode,
} from './types';

export const isEffective = (typeId: string): boolean =>
  EFFECTIVE_CONSULTATION_TYPE_IDS.has(typeId);

export const isAmbientation = (state: FormState): boolean =>
  state.activities.some(
    (activity) => activity.selected && activity.id === AMBIENTATION_ACTIVITY_ID,
  );

export const hasReferral = (state: FormState): boolean =>
  state.activities.some(
    (activity) => activity.selected && activity.categoryId === 'referral',
  );

/** Tratamientos marcados que la ambientación vuelve incompatibles. */
function conflictingTreatments(state: FormState): ActivityIdentity[] {
  if (!isAmbientation(state)) return [];

  return state.activities.filter(
    (activity) =>
      activity.selected &&
      activity.id !== AMBIENTATION_ACTIVITY_ID &&
      isTreatmentCategory(activity.categoryId),
  );
}

/** Se calcula una vez por render; devuelve el predicado para cada fila. */
export function createEnabledPredicate(
  state: FormState,
): (activity: Pick<ActivityIdentity, 'id' | 'categoryId'>) => boolean {
  const effective = isEffective(state.typeId);
  const ambientation = isAmbientation(state);

  return (activity) =>
    effective &&
    (!ambientation ||
      activity.id === AMBIENTATION_ACTIVITY_ID ||
      !isTreatmentCategory(activity.categoryId));
}

export function planCleanup(state: FormState): CleanupPlan {
  if (!isEffective(state.typeId)) {
    return {
      resetAllActivities: true,
      activityIdsToReset: [],
      clearAttentionData: true,
      clearControlled: true,
      removedTreatments: false,
    };
  }

  const activityIdsToReset = conflictingTreatments(state).map(({ id }) => id);

  return {
    resetAllActivities: false,
    activityIdsToReset,
    clearAttentionData: isAmbientation(state),
    clearControlled: false,
    removedTreatments: activityIdsToReset.length > 0,
  };
}

export const isEmptyPlan = (plan: CleanupPlan): boolean =>
  !plan.resetAllActivities &&
  !plan.clearAttentionData &&
  !plan.clearControlled &&
  plan.activityIdsToReset.length === 0;

/** Reglas de negocio: agregar una nueva = agregar un elemento, sin tocar el resto. */
interface Rule {
  readonly code: ViolationCode;
  readonly message: string;
  isViolated(state: FormState): boolean;
}

const RULES: readonly Rule[] = [
  {
    code: 'AMBIENTATION_NEEDS_REFERRAL',
    message: MESSAGES.ambientationNeedsReferral,
    isViolated: (state) => isAmbientation(state) && !hasReferral(state),
  },
  {
    code: 'AMBIENTATION_BLOCKS_TREATMENTS',
    message: MESSAGES.ambientationBlocksTreatments,
    isViolated: (state) => conflictingTreatments(state).length > 0,
  },
];

export function getViolations(state: FormState): Violation[] {
  if (!isEffective(state.typeId)) return [];

  return RULES.filter((rule) => rule.isViolated(state)).map(
    ({ code, message }) => ({ code, message }),
  );
}
