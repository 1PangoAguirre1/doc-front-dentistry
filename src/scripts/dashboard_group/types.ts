import type { DashboardGroupDentist } from '../../lib/api/types/dashboard';

export type DashboardGroupItem = DashboardGroupDentist;

export interface DashboardGroupElements {
  status: HTMLElement;
  body: HTMLTableSectionElement;
  form: HTMLFormElement;
  startDate: HTMLInputElement;
  endDate: HTMLInputElement;
}