import { apiRequest } from "../client";
import type { ApiCatalogActivity, ApiCatalogs, CatalogActivity, Catalogs } from "../types/catalog";
import type { ApiLogout, ApiSession, Logout, Session } from "../types/session";
import type { GetDashboardPersonalOptions } from "../types_core";
import { toDentist, toBranch } from "./utils/mapper";


export async function getSession(
    options: GetDashboardPersonalOptions = {},
): Promise<Session> {
    const response = await apiRequest<ApiSession>("/accounts/me", {
        method: "GET",
        credentials: "include",
        params: {
            ...(options.search !== undefined && { q: options.search }),
            ...(options.page !== undefined && { page: options.page }),
            ...(options.limit !== undefined && { limit: options.limit }),
        }
    });
    return {
        dentist: toDentist(response.dentist),
        branch: toBranch(response.branch)
    }
}

export async function logout(): Promise<Logout> {
  const response = await apiRequest<ApiLogout>("/accounts/logout", {
    method: "POST",
    credentials: "include",
  });

  return {
    message: response?.message,
  };
}