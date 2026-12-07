import { apiRequest } from "../client";
import type { ApiCatalogActivity, ApiCatalogs, CatalogActivity, Catalogs } from "../types/catalog";
import type { GetDashboardPersonalOptions } from "../types_core";
import { toCatalogActivity } from "./utils/mapper";


export async function getCatalogs(
    options: GetDashboardPersonalOptions = {},
): Promise<Catalogs> {
    const response = await apiRequest<ApiCatalogs>("/catalogs/", {
        method: "GET",
        params: {
            ...(options.search !== undefined && { q: options.search }),
            ...(options.page !== undefined && { page: options.page }),
            ...(options.limit !== undefined && { limit: options.limit }),
        }
    });
    return {
        cie10: (response.catalogs.cie10 ?? []).map(toCatalogActivity),
        'completed-endodontics': (response.catalogs["completed-endodontics"] ?? []).map(toCatalogActivity),
        'consultation-types': (response.catalogs["consultation-types"] ?? []).map(toCatalogActivity),
        'dental-operation': (response.catalogs["dental-operation"] ?? []).map(toCatalogActivity),
        'oral-surgery': (response.catalogs["oral-surgery"] ?? []).map(toCatalogActivity),
        priority: (response.catalogs.priority ?? []).map(toCatalogActivity),
        procedures: (response.catalogs.procedures ?? []).map(toCatalogActivity),
        'promotion-prevention': (response.catalogs["promotion-prevention"] ?? []).map(toCatalogActivity),
        referral: (response.catalogs.referral ?? []).map(toCatalogActivity),
        'risk-management': (response.catalogs["risk-management"] ?? []).map(toCatalogActivity),
    }
}