import { controlledCheckbox } from './elements';
import type { FormState } from './types';

function checkedValues(name: string): string[] {
  return Array.from(
    document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`),
  ).map((input) => input.value);
}

function valueOf(selector: string): string | undefined {
  return document.querySelector<HTMLInputElement>(selector)?.value.trim();
}

function resolveDiagnosisId(): number | null {
  const rawValue = valueOf('#dx');

  if (!rawValue) return null;

  const options = document.querySelectorAll<HTMLOptionElement>('#cie option');

  for (const option of options) {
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
      .filter((a) => a.selected)
      .map(({ categoryId, id, name, control, value }) => ({
        category: categoryId,
        activityId: id,
        name,
        value,
      })),
  };
}