
import type { DashboardElements } from './types';

export function getDashboardElements(): DashboardElements | null {
  const status = document.querySelector<HTMLSpanElement>('#status');
  const body = document.querySelector<HTMLTableSectionElement>('#records-body');
  const form = document.querySelector<HTMLFormElement>('#date-range-form');
  const startDate = document.querySelector<HTMLInputElement>('#start-date');
  const endDate = document.querySelector<HTMLInputElement>('#end-date');
  const professional = document.querySelector<HTMLElement>('#professional');

  if (!status || !body || !form || !startDate || !endDate) {
    return null;
  }

  return {
    status,
    body,
    form,
    startDate,
    endDate,
    professional,
  };
}
