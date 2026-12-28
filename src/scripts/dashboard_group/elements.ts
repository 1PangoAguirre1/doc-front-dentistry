import type { DashboardGroupElements } from './types';

export function getDashboardElements(): DashboardGroupElements | null {
  const status = document.getElementById('status');
  const body = document.getElementById('dentists-body');
  const form = document.getElementById('date-range-form');
  const startDate = document.getElementById('start-date');
  const endDate = document.getElementById('end-date');

  if (
    !status ||
    !body ||
    !form ||
    !startDate ||
    !endDate
  ) {
    return null;
  }

  return {
    status,
    body: body as HTMLTableSectionElement,
    form: form as HTMLFormElement,
    startDate: startDate as HTMLInputElement,
    endDate: endDate as HTMLInputElement,
  };
}