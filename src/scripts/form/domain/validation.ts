import { MESSAGES } from '../messages';
import type { DiagnosisIndex } from './diagnosis';
import { getViolations } from './rules';
import type { FieldErrors, FieldKey, FormState } from './types';

export interface ValidationResult {
  valid: boolean;
  fieldErrors: FieldErrors;
  messages: string[];
  firstInvalid: FieldKey | undefined;
}

const REQUIRED_FIELDS: readonly {
  key: FieldKey;
  label: string;
  read: (state: FormState) => string;
}[] = [
  { key: 'type', label: 'Tipo de consulta', read: (s) => s.typeId },
  { key: 'identification', label: 'Identificación', read: (s) => s.patient.identification },
  { key: 'name', label: 'Nombre del paciente', read: (s) => s.patient.name },
];

const FIELD_ORDER: readonly FieldKey[] = ['type', 'identification', 'name', 'diagnosis'];

export function validate(
  state: FormState,
  diagnoses: DiagnosisIndex,
): ValidationResult {
  const fieldErrors: FieldErrors = {};
  const messages: string[] = [];

  for (const { key, label, read } of REQUIRED_FIELDS) {
    if (read(state).trim() === '') {
      const error = MESSAGES.required(label);
      fieldErrors[key] = error;
      messages.push(error);
    }
  }

  // El dx es opcional, pero si se escribió algo debe existir en el catálogo
  // (antes un texto libre terminaba como `null` en silencio).
  if (state.diagnosisText !== '' && !diagnoses.has(state.diagnosisText)) {
    fieldErrors.diagnosis = MESSAGES.invalidDiagnosis;
    messages.push(MESSAGES.invalidDiagnosis);
  }

  messages.push(...getViolations(state).map(({ message }) => message));

  return {
    valid: messages.length === 0,
    fieldErrors,
    messages,
    firstInvalid: FIELD_ORDER.find((key) => fieldErrors[key] !== undefined),
  };
}
