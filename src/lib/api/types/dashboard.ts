import type { ApiDentist, Dentist } from "./people";

export interface ApiDashboardPatient {
  id: number;
  date: string;
  patient__name: string;
  patient__identification_number: string;
}

export interface DashboardPatient {
  id: number;
  date: string;
  name: string;
  identificationNumber: string;
}

export interface DashboardMetrics {
  queriesPerHour: number;
  cupsPerHour: number;
  pypPerCups: number;
  cupsPerQueries: number;
  expectedHours: number;
  standardHour: number;
}

export interface ApiDashboard {
  dentist: ApiDentist;
  patients: ApiDashboardPatient[];
  queries_per_hour: number;
  cups_per_hour: number;
  pyp_per_cups: number;
  cups_per_queries: number;
  expected_hours: number;
  estandar_hour: number;
}

export interface Dashboard {
  dentist: Dentist;
  patients: DashboardPatient[];
  metrics: DashboardMetrics;
}

export interface ApiDashboardGroupDentist {
  dentist_id: number;
  dentist_name: string;
  queries_per_hour: number;
  cups_per_hour: number;
  expected_hours: number;
  estandar_hour: number;
}

export interface DashboardGroupDentist {
  dentistId: number;
  dentistName: string;
  queriesPerHour: number;
  cupsPerHour: number;
  expectedHours: number;
  standardHour: number;
}

export interface ApiMonthlyConsolidatedActivity {
  category: string;
  activity: string;
  days: number[];
  total: number;
}

export interface ApiMonthlyConsolidated {
  branch_id: number;
  year: number;
  month: number;
  days: number[];
  activities: ApiMonthlyConsolidatedActivity[];
}

export interface MonthlyConsolidatedActivity {
  category: string;
  activity: string;
  days: number[];
  total: number;
}

export interface MonthlyConsolidated {
  branchId: number;
  year: number;
  month: number;
  days: number[];
  activities: MonthlyConsolidatedActivity[];
}