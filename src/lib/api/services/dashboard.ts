import { apiRequest } from "../client";
import type { ApiDashboard, Dashboard } from "../types/dashboard";
import type { GetDashboardPersonalOptions } from "../types_core";
import { toDashboardPatient, toDentist } from "./utils/mapper";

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
