import { getBranches } from '../../lib/api/services/branch';
import { login } from '../../lib/api/services/auth';
import type { LoginElements} from './types';
import { getLoginElements } from './elements';
import { setMessage, setPlaceholder, setSubmittingState } from './dom';

function validateCredentials(elements: LoginElements): string | null {
  const identificationValue = elements.identification.value.trim();
  const passwordValue = elements.password.value;
  const branchId = Number(elements.branch.value);

  if (!identificationValue) {
    elements.identification.focus();
    return 'Ingresa tu cédula o identificación.';
  }

  if (!passwordValue) {
    elements.password.focus();
    return 'Ingresa tu contraseña.';
  }

  if (!elements.branch.value || Number.isNaN(branchId) || branchId <= 0) {
    elements.branch.focus();
    return 'Selecciona una sede válida.';
  }

  return null;
}

async function populateBranches(elements: LoginElements): Promise<void> {
  elements.branch.disabled = true;
  setPlaceholder(elements.branch, 'Cargando sedes...');

  try {
    const { items } = await getBranches();
    setPlaceholder(elements.branch, 'Selecciona...');

    if (!items || items.length === 0) {
      setMessage(elements.message, 'No hay sedes disponibles.', 'error');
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
    setPlaceholder(elements.branch, 'Sin sedes disponibles');
    setMessage(elements.message, 'No se pudieron cargar las sedes.', 'error');
  }
}

async function onSubmit(event: Event, elements: LoginElements): Promise<void> {
  event.preventDefault();

  if (elements.submitButton.disabled) {
    return;
  }

  const validationError = validateCredentials(elements);
  if (validationError) {
    setMessage(elements.message, validationError, 'error');
    return;
  }

  setSubmittingState(elements, true);
  setMessage(elements.message, '', 'neutral');

  try {
    const data = await login({
      identificationNumber: elements.identification.value.trim(),
      password: elements.password.value,
      branchId: Number(elements.branch.value),
    });

    const dentistName = data?.dentist?.name ?? 'usuario';
    setMessage(elements.message, `Bienvenido, ${dentistName}. Redirigiendo...`, 'success');
    elements.password.value = '';
    window.location.assign('/form_rips');
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Error de conexión con el servidor.';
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
