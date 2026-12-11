
import { BOGOTA_TIME_ZONE, type DashboardPatientItem } from './types';

function formatDate(value?: string): string {
  if (!value) return '';

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) return value;

  return parsed.toLocaleString('es-CO', {
    timeZone: BOGOTA_TIME_ZONE,
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function renderStatusRow(
  tbody: HTMLTableSectionElement,
  message: string,
  isError = false,
): void {
  const tr = document.createElement('tr');
  const td = document.createElement('td');

  td.colSpan = 3;
  td.className = isError
    ? 'px-4 py-6 text-center text-red-600'
    : 'px-4 py-6 text-center text-slate-500';

  td.textContent = message;

  tr.appendChild(td);
  tbody.replaceChildren(tr);
}

export function buildPatientRow(
  item: DashboardPatientItem,
): HTMLTableRowElement {
  const tr = document.createElement('tr');

  tr.className = 'cursor-pointer hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500';
  tr.tabIndex = 0;
  tr.setAttribute('role', 'link');
  tr.setAttribute(
    'aria-label',
    `Ver detalle del RIPS de ${item.name ?? 'paciente'}`,
  );

  const navigateToDetail = () => {
    window.location.assign(`/rips/${item.id}`);
  };

  tr.addEventListener('click', navigateToDetail);

  tr.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigateToDetail();
    }
  });

  const tdDate = document.createElement('td');
  tdDate.className = 'whitespace-nowrap px-4 py-2.5 text-slate-600';
  tdDate.textContent = formatDate(item.date);

  const tdName = document.createElement('td');
  tdName.className = 'px-4 py-2.5 font-medium text-slate-800';
  tdName.textContent = item.name ?? '';

  const tdId = document.createElement('td');
  tdId.className = 'whitespace-nowrap px-4 py-2.5 text-slate-600';
  tdId.textContent = item.identificationNumber ?? '';

  tr.append(tdDate, tdName, tdId);

  return tr;
}
