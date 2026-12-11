import { SELECTORS } from './selectors';

export interface FormDom {
  form: HTMLFormElement;
  manualDatetime: HTMLInputElement | null;
  typeSelect: HTMLSelectElement;
  identification: HTMLInputElement;
  patientName: HTMLInputElement;
  attentionFields: HTMLFieldSetElement;
  diagnosis: HTMLInputElement;
  diagnosisList: HTMLDataListElement;
  prioritySection: HTMLElement;
  priorityOptions: HTMLElement;
  riskOptions: HTMLElement;
  categories: HTMLElement;
  lockMessage: HTMLElement;
  businessRules: HTMLElement;
  summary: HTMLElement;
  message: HTMLElement;
  clearButton: HTMLButtonElement;
  controlled: HTMLInputElement;
}

function required<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Elemento requerido no encontrado: ${selector}`);
  return element;
}

function optional<T extends Element>(selector: string): T | null {
  return document.querySelector<T>(selector);
}

/** Se llama desde el bootstrap, nunca al importar el módulo. */
export function resolveDom(): FormDom {
  return {
    form: required<HTMLFormElement>(SELECTORS.form),
    manualDatetime: optional<HTMLInputElement>(SELECTORS.manualDatetime),
    typeSelect: required<HTMLSelectElement>(SELECTORS.typeSelect),
    identification: required<HTMLInputElement>(SELECTORS.identification),
    patientName: required<HTMLInputElement>(SELECTORS.patientName),
    attentionFields: required<HTMLFieldSetElement>(SELECTORS.attentionFields),
    diagnosis: required<HTMLInputElement>(SELECTORS.diagnosis),
    diagnosisList: required<HTMLDataListElement>(SELECTORS.diagnosisList),
    prioritySection: required<HTMLElement>(SELECTORS.prioritySection),
    priorityOptions: required<HTMLElement>(SELECTORS.priorityOptions),
    riskOptions: required<HTMLElement>(SELECTORS.riskOptions),
    categories: required<HTMLElement>(SELECTORS.categories),
    lockMessage: required<HTMLElement>(SELECTORS.lockMessage),
    businessRules: required<HTMLElement>(SELECTORS.businessRules),
    summary: required<HTMLElement>(SELECTORS.summary),
    message: required<HTMLElement>(SELECTORS.message),
    clearButton: required<HTMLButtonElement>(SELECTORS.clearButton),
    controlled: required<HTMLInputElement>(SELECTORS.controlled),
  };
}
