function el<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Elemento no encontrado: ${selector}`);
  return element;
}

export const form = el<HTMLFormElement>('form');
export const typeSelect = el<HTMLSelectElement>('#tipo');
export const attentionFields = el<HTMLFieldSetElement>('#datos');
export const diagnosisInput = el<HTMLInputElement>('#dx');
export const prioritySection = el<HTMLFieldSetElement>('#priority-section');
export const priorityCheckboxes = document.querySelectorAll<HTMLInputElement>(
  'input[name="atencionPrioritaria"]',
);
export const riskCheckboxes = document.querySelectorAll<HTMLInputElement>(
  'input[name="gestionRiesgo"]',
);
export const categoriesContainer = el<HTMLElement>('#cats');
export const lockMessage = el<HTMLElement>('#lockmsg');
export const businessRules = el<HTMLElement>('#business-rules');
export const summaryOutput = el<HTMLElement>('#res');
export const message = el<HTMLElement>('#msg');
export const clearButton = el<HTMLButtonElement>('#limpiar');
export const controlledCheckbox = el<HTMLInputElement>('#ctrl');