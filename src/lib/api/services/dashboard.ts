import { apiRequest } from "../client";
import type { ApiDashboard, Dashboard } from "../types/dashboard";
import type { GetDashboardPersonalOptions } from "../types_core";
import { toDashboardPatient, toDentist } from "./utils/mapper";

import type {
  ApiDashboardGroupDentist,
  DashboardGroupDentist,
} from "../types/dashboard";

import type { GetDashboardGroupOptions } from "../types_core";

import type {
  ApiMonthlyConsolidated,
  MonthlyConsolidated,
} from "../types/dashboard";

export async function getDashboardPersonal(
  options: GetDashboardPersonalOptions = {},
): Promise<Dashboard> {
  const response = await apiRequest<ApiDashboard>("/dashboards/personal", {
    method: "GET",
    params: {
      ...(options.search !== undefined && { q: options.search }),
      ...(options.page !== undefined && { page: options.page }),
      ...(options.limit !== undefined && { limit: options.limit }),
      ...(options.startDate && { start_date: options.startDate }),
      ...(options.endDate && { end_date: options.endDate }),
      ...(options.dentistId !== undefined && {
          dentist_id: options.dentistId,
        }),
    },
  });

  return {
    dentist: toDentist(response.dentist),
    patients: (response.patients ?? []).map(toDashboardPatient),
    metrics: {
      queriesPerHour: response.queries_per_hour ?? 0,
      cupsPerHour: response.cups_per_hour ?? 0,
      pypPerCups: response.pyp_per_cups ?? 0,
      cupsPerQueries: response.cups_per_queries ?? 0,
      expectedHours: response.expected_hours ?? 0,
      standardHour: response.estandar_hour ?? 0,
    },
  };
}

export async function getDashboardGroup(
  options: GetDashboardGroupOptions = {},
): Promise<DashboardGroupDentist[]> {
  const response = await apiRequest<ApiDashboardGroupDentist[]>(
    "/dashboards/group",
    {
      method: "GET",
      params: {
        ...(options.startDate && { start_date: options.startDate }),
        ...(options.endDate && { end_date: options.endDate }),
      },
    },
  );

  return (response ?? []).map((dentist) => ({
    dentistId: dentist.dentist_id,
    dentistName: dentist.dentist_name,
    queriesPerHour: dentist.queries_per_hour ?? 0,
    cupsPerHour: dentist.cups_per_hour ?? 0,
    expectedHours: dentist.expected_hours ?? 0,
    standardHour: dentist.estandar_hour ?? 0,
  }));
}

export async function getMonthlyConsolidated(
  branchId: number,
  month: string,
): Promise<MonthlyConsolidated> {
  const response = await apiRequest<ApiMonthlyConsolidated>(
    "/dashboards/monthly-consolidated",
    {
      method: "GET",
      params: {
        branch_id: branchId,
        month,
      },
    },
  );

  return {
    branchId: response.branch_id,
    year: response.year,
    month: response.month,
    days: response.days,
    activities: response.activities.map((activity) => ({
      category: activity.category,
      activity: activity.activity,
      days: activity.days,
      total: activity.total,
    })),
  };
}