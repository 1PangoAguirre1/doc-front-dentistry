import '../logout';
import { getDashboardPersonal } from '../../lib/api/services/dashboard';
import { type DashboardPatientItem } from './types';
import { getDashboardElements } from './elements';
import { buildPatientRow, renderStatusRow } from './dom';


function parseTimestamp(value?: string): number {
  if (!value) return 0;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? 0 : time;
}


export async function initDashboardPersonal(): Promise<void> {
  const elements = getDashboardElements();
  if (!elements) return;

  elements.status.textContent = 'Cargando...';
  renderStatusRow(elements.body, 'Cargando registros...');

  try {
    const data = await getDashboardPersonal();

    if (elements.professional) {
      elements.professional.textContent = data?.dentist?.name ?? 'Sin nombre';
    }

    const patients: DashboardPatientItem[] = Array.isArray(data?.patients)
      ? [...data.patients]
      : [];

    patients.sort((a, b) => parseTimestamp(b.date) - parseTimestamp(a.date));

    elements.status.textContent = `${patients.length} registro(s)`;

    if (patients.length === 0) {
      renderStatusRow(elements.body, 'Sin registros');
      return;
    }

    const rows = patients.map(buildPatientRow);
    elements.body.replaceChildren(...rows);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error al cargar los registros.';
    elements.status.textContent = 'Error';
    renderStatusRow(elements.body, message, true);
  }
}

void initDashboardPersonal();
