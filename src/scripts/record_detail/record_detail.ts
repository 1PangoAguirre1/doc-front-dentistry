
import { getRecordDetail } from '../../lib/api/services/record_detail';
import { deleteRecord } from '../../lib/api/services/records';
import type { RecordDetail } from '../../lib/api/types/record_detail';

const CATEGORY_LABELS: Record<string, string> = {
  care_priority: 'Prioridad de atención',
  completed_endodontics: 'Endodoncia terminada',
  dental_operation: 'Operatoria',
  oral_surgery: 'Cirugía',
  procedures: 'Trámites y apoyos',
  promotion_prevention: 'Promoción y prevención',
  referral: 'Remisión',
  risk_management: 'Gestión del riesgo',
};

function setText(id: string, value: string): void {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString('es-CO', {
    timeZone: 'America/Bogota',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function formatHeaderDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString('es-CO', {
    timeZone: 'America/Bogota',
  });
}

function renderActivities(record: RecordDetail): void {
  const tbody = document.getElementById(
    'activities-body',
  ) as HTMLTableSectionElement | null;

  if (!tbody) return;

  if (record.activities.length === 0) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');

    cell.colSpan = 3;
    cell.className = 'px-4 py-6 text-center text-slate-500';
    cell.textContent = 'No hay actividades registradas.';

    row.appendChild(cell);
    tbody.replaceChildren(row);

    return;
  }

  const rows = record.activities.map((activity) => {
    const row = document.createElement('tr');

    const category = document.createElement('td');
    category.className = 'px-4 py-3 text-slate-600';
    category.textContent =
      CATEGORY_LABELS[activity.category] ?? activity.category;

    const name = document.createElement('td');
    name.className = 'px-4 py-3 font-medium text-slate-800';
    name.textContent = activity.name ?? 'Sin nombre';

    const quantity = document.createElement('td');
    quantity.className = 'px-4 py-3 text-center tabular-nums';
    quantity.textContent =
      activity.quantity !== null ? String(activity.quantity) : '—';

    if (activity.category === 'referral' && activity.destinationName) {
      name.textContent += ` (${activity.destinationName})`;
    }

    row.append(category, name, quantity);

    return row;
  });

  tbody.replaceChildren(...rows);
}

function renderRecord(record: RecordDetail): void {
  // Header
  setText('branch', record.branch.name);
  setText('professional', record.dentist.name);
  setText('date', formatHeaderDate(record.date));

  // General information
  setText('record-date', formatDate(record.date));

  setText('patient-name', record.patient.name);
  setText(
    'patient-identification',
    record.patient.identificationNumber,
  );

  setText('dentist-name', record.dentist.name);
  setText('branch-name', record.branch.name);
  setText('consultation-type', record.consultationType.name);

  // Clinical information
  setText(
    'diagnosis',
    record.diagnosis?.name ?? 'Sin diagnóstico registrado',
  );

  setText(
    'controlled-patient',
    record.controlledPatient === null
      ? 'No registrado'
      : record.controlledPatient
        ? 'Sí'
        : 'No',
  );

  renderActivities(record);
}

async function initRecordDetail(): Promise<void> {
    const container = document.querySelector<HTMLElement>(
        '[data-record-id]',
    );

    const status = document.getElementById('record-status');

    if (!container || !status) return;

    const params = new URLSearchParams(window.location.search);
    const recordId = Number(params.get('id'));

    if (!Number.isInteger(recordId) || recordId <= 0) {
        status.textContent = 'Identificador de RIPS inválido.';
        return;
    }

  try {
    const record = await getRecordDetail(recordId);

    renderRecord(record);

    status.textContent = `RIPS #${record.id}`;
    status.className =
      'rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600';

    const deleteBtn = document.getElementById('delete-record-btn',) as HTMLButtonElement | null;

    container.dataset.recordId = String(record.id);
    renderRecord(record);

    status.textContent = `RIPS #${record.id}`;
    status.className =
      'flex min-h-8 items-center text-sm font-medium text-slate-700';

    if (deleteBtn) {
      deleteBtn.disabled = false;
      deleteBtn.addEventListener("click", async () => {
        try {
          const deleteRips = {recordId: record.id}
          await deleteRecord(deleteRips)
          window.location.assign("../dashboard_personal");
        } catch (error) {
          console.error("Error al llamar a la API:", error);
        }
      })
    }

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Error al consultar el RIPS.';

    status.textContent = message;
    status.className =
      'flex min-h-8 items-center text-sm text-red-600';

  }
}

void initRecordDetail();

