import { REQUIRED_FIELDS } from './constants';
import { message } from './elements';
import { getViolations } from './rules';
import type { FormState } from './types';

function setFieldError(id: string, error: string): void {
  const field = document.getElementById(id);
  const errorElement = document.getElementById(`error-${id}`);

  if (!field || !errorElement) return;

  errorElement.textContent = error;
  errorElement.classList.toggle('hidden', !error);

  field.setAttribute('aria-invalid', String(Boolean(error)));
  field.classList.toggle('border-red-500', Boolean(error));
  field.classList.toggle('border-slate-300', !error);
}

export function clearFieldErrors(): void {
  REQUIRED_FIELDS.forEach(({ id }) => setFieldError(id, ''));
}

export function showMessage(text: string, isError: boolean): void {
  message.textContent = text;
  message.classList.toggle('text-red-600', isError);
  message.classList.toggle('text-teal-700', !isError);
}

export function clearMessage(): void {
  message.textContent = '';
}

export function validate(state: FormState): boolean {
  clearFieldErrors();

  const errors: string[] = [];
  let firstInvalid: HTMLElement | null = null;

  for (const { id, label } of REQUIRED_FIELDS) {
    const field = document.getElementById(id) as
      | HTMLInputElement
      | HTMLSelectElement
      | null;

    if (!field || !field.value.trim()) {
      const error = `${label} es obligatorio.`;
      setFieldError(id, error);
      errors.push(error);
      firstInvalid ??= field;
    }
  }

  errors.push(...getViolations(state).map((violation) => violation.message));

  if (errors.length > 0) {
    showMessage(errors.map((error) => `• ${error}`).join(' '), true);
    firstInvalid?.focus();
    return false;
  }

  showMessage('Validaciones correctas.', false);
  return true;
}