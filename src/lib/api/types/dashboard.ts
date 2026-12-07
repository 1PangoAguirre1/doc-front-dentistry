import type { ApiDentist, Dentist } from "./people";

export interface ApiDashboardPatient {
  date: string;
  patient__name: string;
  patient__identification_number: string;
}

export interface DashboardPatient {
  date: string;
  name: string;
  identificationNumber: string;
}

export interface ApiDashboard {
  dentist: ApiDentist;
  patients: ApiDashboardPatient[];
}

export interface Dashboard {
  dentist: Dentist;
  patients: DashboardPatient[];
}