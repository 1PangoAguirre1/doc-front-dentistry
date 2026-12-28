
export interface DashboardPatientItem {
  id: number;
  date?: string;
  name?: string;
  identificationNumber?: string;
}

export interface DashboardElements {
  status: HTMLElement;
  body: HTMLTableSectionElement;
  form: HTMLFormElement;
  startDate: HTMLInputElement;
  endDate: HTMLInputElement;
  professional: HTMLElement | null;
}

export const BOGOTA_TIME_ZONE = 'America/Bogota';