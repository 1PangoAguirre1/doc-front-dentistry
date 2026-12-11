
export interface DashboardPatientItem {
  id: number;
  date?: string;
  name?: string;
  identificationNumber?: string;
}

export interface DashboardElements {
  status: HTMLSpanElement;
  body: HTMLTableSectionElement;
  professional: HTMLElement | null;
}

export const BOGOTA_TIME_ZONE = 'America/Bogota';
