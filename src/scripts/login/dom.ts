import type { LoginElements, MessageType } from './types';

export function setMessage(
  el: HTMLParagraphElement,
  text: string,
  type: MessageType = 'neutral',
): void {
  el.textContent = text;
  el.classList.remove('text-red-600', 'text-green-700', 'text-slate-600');

  if (type === 'error') {
    el.classList.add('text-red-600');
  } else if (type === 'success') {
    el.classList.add('text-green-700');
  } else {
    el.classList.add('text-slate-600');
  }
}

export function setPlaceholder(select: HTMLSelectElement, label: string): void {
  select.innerHTML = '';

  const option = document.createElement('option');
  option.value = '';
  option.textContent = label;
  option.selected = true;
  option.disabled = true;

  select.appendChild(option);
}

export function setSubmittingState(
  elements: LoginElements,
  submitting: boolean,
): void {
  elements.submitButton.disabled = submitting;
  elements.submitButton.textContent = submitting ? 'Validando...' : 'Iniciar sesión';
  elements.identification.disabled = submitting;
  elements.password.disabled = submitting;
  elements.branch.disabled = submitting || elements.branch.options.length <= 1;
}