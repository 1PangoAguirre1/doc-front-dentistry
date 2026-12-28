
import type { DashboardGroupItem } from './types';

function formatMetric(value: number | undefined, decimals = 2): string {
  const safeValue =
    typeof value === 'number' && Number.isFinite(value) ? value : 0;

  return safeValue.toFixed(decimals);
}

export function buildDentistRow(
  dentist: DashboardGroupItem,
  options: { startDate?: string; endDate?: string } = {},
): HTMLTableRowElement {
  const row = document.createElement('tr');
  row.className = 'transition-colors hover:bg-slate-50';

  const nameCell = document.createElement('td');
  nameCell.className =
    'px-4 py-3 font-medium';

  const link = document.createElement('a');
  link.className =
    'cursor-pointer font-medium text-slate-800 transition-colors duration-150 hover:text-slate-600';
  link.textContent = dentist.dentistName || 'Sin nombre';

  const params = new URLSearchParams({
    dentist_id: String(dentist.dentistId),
  });

  if (options.startDate) {
    params.set('start_date', options.startDate);
  }

  if (options.endDate) {
    params.set('end_date', options.endDate);
  }

  link.href = `/dashboard_personal?${params.toString()}`;
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.assign(link.href);
  });

  nameCell.appendChild(link);
  row.appendChild(nameCell);

  const cells = [
    {
      value: formatMetric(dentist.queriesPerHour),
      className: 'px-4 py-3 text-right tabular-nums text-slate-700',
    },
    {
      value: formatMetric(dentist.cupsPerHour),
      className: 'px-4 py-3 text-right tabular-nums text-slate-700',
    },
    {
      value: `${formatMetric(dentist.expectedHours)} h`,
      className: 'px-4 py-3 text-right tabular-nums text-slate-700',
    },
    {
      value: `${formatMetric(dentist.standardHour)} %`,
      className: 'px-4 py-3 text-right tabular-nums text-slate-700',
    },
  ];

  for (const cell of cells) {
    const td = document.createElement('td');
    td.className = cell.className;
    td.textContent = cell.value;
    row.appendChild(td);
  }

  const actionCell = document.createElement('td');
  actionCell.className = 'px-3 py-3 text-center text-slate-400';
  actionCell.textContent = '›';
  row.appendChild(actionCell);

  return row;
}

export function renderStatusRow(
  body: HTMLTableSectionElement,
  message: string,
  isError = false,
): void {
  const row = document.createElement('tr');
  const cell = document.createElement('td');

  cell.colSpan = 6;
  cell.className = isError
    ? 'px-4 py-6 text-center text-red-600'
    : 'px-4 py-6 text-center text-slate-500';

  cell.textContent = message;

  row.appendChild(cell);
  body.replaceChildren(row);
}
