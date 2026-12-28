import '../logout';
import { renderHeaderDate } from '../shared/date';
import { getDashboardGroup } from '../../lib/api/services/dashboard';
import { getDashboardElements } from './elements';
import { buildDentistRow, renderStatusRow } from './dom';

async function loadDashboard(
  elements: NonNullable<ReturnType<typeof getDashboardElements>>,
  options: { startDate?: string; endDate?: string } = {},
): Promise<void> {
  elements.status.textContent = 'Cargando...';
  renderStatusRow(elements.body, 'Cargando odontólogos...');

  try {
    const dentists = await getDashboardGroup(options);

    elements.status.textContent = `${dentists.length} odontólogo(s)`;

    if (dentists.length === 0) {
      renderStatusRow(elements.body, 'No hay odontólogos registrados');
      return;
    }

    const rows = dentists.map((dentist) =>
      buildDentistRow(dentist, options),
    );
    elements.body.replaceChildren(...rows);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Error al cargar el dashboard grupal.';

    elements.status.textContent = 'Error';
    renderStatusRow(elements.body, message, true);
  }
}

export async function initDashboardGroup(): Promise<void> {
  renderHeaderDate();

  const elements = getDashboardElements();
  if (!elements) return;

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();

    const startDate = elements.startDate.value || undefined;
    const endDate = elements.endDate.value || undefined;

    if (startDate && endDate && endDate < startDate) {
      elements.status.textContent =
        'La fecha fin no puede ser menor que la de inicio';
      return;
    }

    void loadDashboard(elements, { startDate, endDate });
  });

  await loadDashboard(elements);
}

void initDashboardGroup();