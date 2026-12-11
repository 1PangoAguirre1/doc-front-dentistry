import type { FieldKey } from '../domain/types';

/** Único lugar que conoce los ids/selectores de los .astro. */
export const SELECTORS = {
  form: '#record-form',
  manualDatetime: '#manual-datetime',
  typeSelect: '#tipo',
  identification: '#cc',
  patientName: '#nombre',
  attentionFields: '#datos',
  diagnosis: '#dx',
  diagnosisList: '#cie',
  prioritySection: '#priority-section',
  priorityOptions: '#priority-options',
  riskOptions: '#risk-options',
  categories: '#cats',
  lockMessage: '#lockmsg',
  businessRules: '#business-rules',
  summary: '#res',
  message: '#msg',
  clearButton: '#limpiar',
  controlled: '#ctrl',
  professional: '#professional',
  branch: '#branch',
  date: '#date',
} as const;

/** id del input de cada campo; su error vive en `error-<id>`. */
export const FIELD_IDS: Readonly<Record<FieldKey, string>> = {
  type: 'tipo',
  identification: 'cc',
  name: 'nombre',
  diagnosis: 'dx',
};

export const INPUT_NAMES = {
  priority: 'atencionPrioritaria',
  risk: 'gestionRiesgo',
} as const;
