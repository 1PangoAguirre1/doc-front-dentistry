import '../logout';
import { renderHeaderDate } from '../shared/date';
import { getDashboardPersonal } from '../../lib/api/services/dashboard';
import { type DashboardPatientItem } from './types';
import { getDashboardElements } from './elements';
import { buildPatientRow, renderStatusRow } from './dom';

function parseTimestamp(value?: string): number {
  if (!value) return 0;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? 0 : time;
}

function formatMetric(value: number | undefined, decimals = 2): string {
  const safeValue =
    typeof value === 'number' && Number.isFinite(value) ? value : 0;

  return safeValue.toFixed(decimals);
}

function renderMetrics(metrics?: {
  queriesPerHour?: number;
  cupsPerHour?: number;
  pypPerCups?: number;
  cupsPerQueries?: number;
  expectedHours?: number;
  standardHour?: number;
}): void {
  const setText = (id: string, text: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('metric-queries-per-hour', formatMetric(metrics?.queriesPerHour));
  setText('metric-cups-per-hour', formatMetric(metrics?.cupsPerHour));
  setText('metric-pyp-per-cups', formatMetric(metrics?.pypPerCups));
  setText('metric-cups-per-queries', formatMetric(metrics?.cupsPerQueries));
  setText('metric-expected-hours', `${formatMetric(metrics?.expectedHours)} h`);
  setText('metric-standard-hour', `${formatMetric(metrics?.standardHour)} %`);
}

async function loadDashboard(
  elements: NonNullable<ReturnType<typeof getDashboardElements>>,
  options: {
    dentistId?: number;
    startDate?: string;
    endDate?: string;
  } = {},
): Promise<void> {
  elements.status.textContent = 'Cargando...';
  renderStatusRow(elements.body, 'Cargando registros...');

  try {
    const data = await getDashboardPersonal(options);

    if (elements.professional) {
      elements.professional.textContent = data?.dentist?.name ?? 'Sin nombre';
    }

    renderMetrics(data?.metrics);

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
    renderMetrics();
    renderStatusRow(elements.body, message, true);
  }
}

export async function initDashboardPersonal(): Promise<void> {
  renderHeaderDate();

  const elements = getDashboardElements();
  if (!elements) return;

  const params = new URLSearchParams(window.location.search);

  const rawDentistId = params.get('dentist_id');
  const dentistId =
    rawDentistId && /^\d+$/.test(rawDentistId)
      ? Number(rawDentistId)
      : undefined;

  const initialStartDate = params.get('start_date') || undefined;
  const initialEndDate = params.get('end_date') || undefined;

  if (initialStartDate) {
    elements.startDate.value = initialStartDate;
  }

  if (initialEndDate) {
    elements.endDate.value = initialEndDate;
  }

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();

    const startDate = elements.startDate.value || undefined;
    const endDate = elements.endDate.value || undefined;

    if (startDate && endDate && endDate < startDate) {
      elements.status.textContent =
        'La fecha fin no puede ser menor que la de inicio';
      return;
    }

    void loadDashboard(elements, {
      dentistId,
      startDate,
      endDate,
    });
  });

  await loadDashboard(elements, {
    dentistId,
    startDate: initialStartDate,
    endDate: initialEndDate,
  });
}

void initDashboardPersonal();