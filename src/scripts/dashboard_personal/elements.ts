import type { DashboardElements } from "./types";

export function getDashboardElements(): DashboardElements | null {
  const status = document.querySelector<HTMLSpanElement>('#status');
  const body = document.querySelector<HTMLTableSectionElement>('#records-body');
  const professional = document.querySelector<HTMLElement>('#professional');

  if (!status || !body) {
    return null;
  }

  return { status, body, professional };
}