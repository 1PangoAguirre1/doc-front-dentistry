import '../logout';

import { getCatalogs } from '../../lib/api/services/catalog';
import { getSession } from '../../lib/api/services/session';
import { renderCatalogs } from './dom-and-catalogs';

async function initForm(): Promise<void> {
  try {
    const [catalogs, session] = await Promise.all([
      getCatalogs(),
      getSession(),
    ]);

    renderCatalogs(catalogs);

    const professional = document.querySelector('#professional');
    const branch = document.querySelector('#branch');

    if (professional) {
      professional.textContent = session.dentist.name;
    }

    if (branch) {
      branch.textContent = session.branch.name;
    }

    await import('./main');
  } catch (error) {
    console.error('Error al inicializar el formulario:', error);

    const message = document.querySelector('#msg');

    if (message) {
      message.textContent = 'No se pudieron cargar los datos. Intenta nuevamente.';
    }
  }
}

void initForm();