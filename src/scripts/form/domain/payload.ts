import type { RecordPayload } from '../../../lib/api/types/records';
import type { DiagnosisIndex } from './diagnosis';
import type { FormState } from './types';

/** Mapper puro FormState -> contrato del backend. La forma del payload no cambia. */
export function buildPayload(
  state: FormState,
  diagnoses: DiagnosisIndex,
): RecordPayload {
  return {
    patient: {
      identification: state.patient.identification,
      name: state.patient.name,
    },
    attention: {
      consultationTypeId: Number(state.typeId),
      diagnosisId: diagnoses.get(state.diagnosisText) ?? null,
      priority: state.priority,
      riskManagement: state.riskManagement,
      controlled: state.controlled,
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
