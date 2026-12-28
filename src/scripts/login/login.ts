import { getBranches } from '../../lib/api/services/branch';
import { login } from '../../lib/api/services/auth';
import type { LoginInput } from '../../lib/api/types/auth';
import type { LoginElements } from './types';
import { getLoginElements } from './elements';
import { setMessage, setPlaceholder, setSubmittingState } from './dom';

function validateCredentials(elements: LoginElements): string | null {
  if (!elements.identification.value.trim()) {
    elements.identification.focus();
    return 'Ingresa tu cédula o identificación.';
  }

  if (!elements.password.value) {
    elements.password.focus();
    return 'Ingresa tu contraseña.';
  }

  return null;
}

async function populateBranches(elements: LoginElements): Promise<void> {
  elements.branch.disabled = true;
  setPlaceholder(elements.branch, 'Cargando sedes...');

  try {
    const { items } = await getBranches();

    setPlaceholder(elements.branch, 'Selecciona una sede');

    if (!items || items.length === 0) {
      elements.branch.disabled = true;
      return;
    }

    const fragment = document.createDocumentFragment();

    for (const branchItem of items) {
      const option = document.createElement('option');
      option.value = String(branchItem.id);
      option.textContent = branchItem.name;
      fragment.appendChild(option);
    }

    elements.branch.appendChild(fragment);
    elements.branch.disabled = false;
  } catch (error) {
    console.error('Error al cargar sedes:', error);
    setPlaceholder(elements.branch, 'Sedes no disponibles');
    elements.branch.disabled = true;
  }
}

async function onSubmit(event: Event, elements: LoginElements): Promise<void> {
  event.preventDefault();

  if (elements.submitButton.disabled) return;

  const validationError = validateCredentials(elements);

  if (validationError) {
    setMessage(elements.message, validationError, 'error');
    return;
  }

  setSubmittingState(elements, true);
  setMessage(elements.message, '', 'neutral');

  try {
    const input: LoginInput = {
      identificationNumber: elements.identification.value.trim(),
      password: elements.password.value,
    };

    const branchId = Number(elements.branch.value);

    if (elements.branch.value && Number.isInteger(branchId) && branchId > 0) {
      input.branchId = branchId;
    }

    const data = await login(input);

    if (data.role === 'dentist') {
      setMessage(elements.message, `Bienvenido, ${data.dentist.name}. Redirigiendo...`, 'success');
      window.location.assign('/form_rips');
      return;
    }

    setMessage(elements.message, `Bienvenido, ${data.auditor.name}. Redirigiendo...`, 'success');
    window.location.assign('/dashboard_group');
  } catch (error) {
    const errorMessage = error instanceof Error
      ? error.message
      : 'Error de conexión con el servidor.';

    setMessage(elements.message, errorMessage, 'error');
    setSubmittingState(elements, false);
  }
}

export function initLogin(): void {
  const elements = getLoginElements();

  if (!elements) return;

  elements.form.addEventListener('submit', (event) => {
    void onSubmit(event, elements);
  });

  window.addEventListener('pageshow', () => {
    setSubmittingState(elements, false);
  });

  void populateBranches(elements);
}

initLogin();