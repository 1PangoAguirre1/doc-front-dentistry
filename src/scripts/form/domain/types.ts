import type { CategoryId } from './catalog-policy';

export type ControlType = 'quantity' | 'toggle' | 'select';

export interface ActivityIdentity {
  id: string;
  categoryId: CategoryId;
  name: string;
}

interface ActivityBase extends ActivityIdentity {
  selected: boolean;
}

/** Unión discriminada por `control`: el tipo de `value` queda garantizado. */
export type Activity =
  | (ActivityBase & { control: 'quantity'; value: number })
  | (ActivityBase & { control: 'toggle'; value: boolean })
  | (ActivityBase & { control: 'select'; value: string; label?: string | undefined });

/** Foto inmutable de lo que hay en pantalla. El dominio sólo ve esto. */
export interface FormState {
  typeId: string;
  patient: { identification: string; name: string };
  diagnosisText: string;
  priority: string[];
  riskManagement: string[];
  controlled: boolean;
  activities: Activity[];
}

export type ViolationCode =
  | 'AMBIENTATION_NEEDS_REFERRAL'
  | 'AMBIENTATION_BLOCKS_TREATMENTS';

export interface Violation {
  code: ViolationCode;
  message: string;
}

export type FieldKey = 'type' | 'identification' | 'name' | 'diagnosis';
export type FieldErrors = Partial<Record<FieldKey, string>>;

/** Qué debe limpiarse en pantalla para que el estado sea coherente. */
export interface CleanupPlan {
  resetAllActivities: boolean;
  activityIdsToReset: string[];
  clearAttentionData: boolean; // dx + prioridad + gestión de riesgo
  clearControlled: boolean;
  removedTreatments: boolean; // dispara el aviso al usuario
}
