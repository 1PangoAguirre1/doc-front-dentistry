
import '../logout';

import { getBranches } from '../../lib/api/services/branch';
import { getMonthlyConsolidated } from '../../lib/api/services/dashboard';

import type { MonthlyConsolidatedActivity } from '../../lib/api/types/dashboard';

interface MonthlyElements {
  form: HTMLFormElement;
  branch: HTMLSelectElement;
  month: HTMLInputElement;
  status: HTMLElement;
  head: HTMLTableSectionElement;
  body: HTMLTableSectionElement;
}

function getElements(): MonthlyElements | null {
  const form = document.querySelector<HTMLFormElement>('#monthly-form');
  const branch = document.querySelector<HTMLSelectElement>('#branch-select');
  const month = document.querySelector<HTMLInputElement>('#month-select');
  const status = document.querySelector<HTMLElement>('#monthly-status');
  const head = document.querySelector<HTMLTableSectionElement>('#monthly-head');
  const body = document.querySelector<HTMLTableSectionElement>('#monthly-body');

  if (!form || !branch || !month || !status || !head || !body) {
    return null;
  }

  return { form, branch, month, status, head, body };
}

function getCurrentMonth(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');

  return `${year}-${month}`;
}

function createCell(
  tag: 'th' | 'td',
  value: string | number,
): HTMLTableCellElement {
  const cell = document.createElement(tag);
  cell.textContent = String(value);
  cell.className = 'border border-gray-200 px-3 py-2 whitespace-nowrap';

  return cell;
}

function renderTable(
  elements: MonthlyElements,
  days: number[],
  activities: MonthlyConsolidatedActivity[],
): void {
  elements.head.replaceChildren();
  elements.body.replaceChildren();

  const header = document.createElement('tr');

  header.append(createCell('th', 'Actividad'));

  days.forEach((day) => {
    header.append(createCell('th', day));
  });

  header.append(createCell('th', 'TOTAL'));
  elements.head.append(header);

  if (activities.length === 0) {
    const row = document.createElement('tr');
    const cell = createCell('td', 'No hay actividades registradas');
    cell.colSpan = days.length + 2;
    row.append(cell);
    elements.body.append(row);
    return;
  }

  activities.forEach((activity) => {
    const row = document.createElement('tr');

    row.append(createCell('td', activity.activity));

    activity.days.forEach((quantity) => {
      row.append(createCell('td', quantity));
    });

    row.append(createCell('td', activity.total));

    elements.body.append(row);
  });
}

async function loadBranches(elements: MonthlyElements): Promise<void> {
  elements.status.textContent = 'Cargando sedes...';

  const response = await getBranches();

  elements.branch.replaceChildren();

  response.items.forEach((branch) => {
    const option = document.createElement('option');
    option.value = String(branch.id);
    option.textContent = branch.name;
    elements.branch.append(option);
  });

  if (response.items.length === 0) {
    elements.status.textContent = 'No hay sedes disponibles.';
    return;
  }

  await loadMonthlyReport(elements);
}

async function loadMonthlyReport(elements: MonthlyElements): Promise<void> {
  const branchId = Number(elements.branch.value);
  const month = elements.month.value;

  if (!branchId || !month) {
    elements.status.textContent = 'Selecciona una sede y un mes.';
    return;
  }

  elements.status.textContent = 'Cargando consolidado...';
  elements.head.replaceChildren();
  elements.body.replaceChildren();

  try {
    const report = await getMonthlyConsolidated(branchId, month);

    renderTable(elements, report.days, report.activities);

    const branchName =
      elements.branch.selectedOptions[0]?.textContent ?? 'Sede';

    elements.status.textContent =
      `${branchName} · ${month} · ${report.activities.length} actividades`;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Error al consultar el consolidado mensual.';

    elements.status.textContent = message;
  }
}

async function initMonthlyDashboard(): Promise<void> {
  const elements = getElements();

  if (!elements) return;

  elements.month.value = getCurrentMonth();

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();
    void loadMonthlyReport(elements);
  });

  try {
    await loadBranches(elements);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'No fue posible cargar las sedes.';

    elements.status.textContent = message;
  }
}

void initMonthlyDashboard();
