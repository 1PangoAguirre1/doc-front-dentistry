import { apiRequest } from "../client";
import type { ApiDashboard, ApiDashboardPatient, Dashboard, DashboardPatient } from "../types/dashboard";
import type { ApiDentist, Dentist } from "../types/people";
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
        }
    });
    return {
        dentist: toDentist(response.dentist),
        patients: (response.patients ?? []).map(toDashboardPatient),
    }
}