import type { ApiBranch, Branch } from "../../types/branch";
import type { ApiCatalogActivity, CatalogActivity } from "../../types/catalog";
import type { ApiDashboardPatient, DashboardPatient } from "../../types/dashboard";
import type { ApiDentist, Dentist } from "../../types/people";

export function toBranch(raw: ApiBranch): Branch {
  return {
    id: raw.id,
    name: raw.name,
  };
}

export function toCatalogActivity(catalog: ApiCatalogActivity): CatalogActivity {
    return {
        id: catalog.id,
        name: catalog.name,
        ...(catalog.control !== undefined && { control: catalog.control }),
        ...(catalog.toggleLabel !== undefined && { toggleLabel: catalog.toggleLabel }),
        ...(catalog.options !== undefined && { options: catalog.options }),
    };
}

export function toDentist(dentist: ApiDentist): Dentist {
    return {
        id: dentist.id,
        name: dentist.name,
    };
}

export function toDashboardPatient(raw: ApiDashboardPatient): DashboardPatient {
    return {
        date: raw.date,
        name: raw.patient__name,
        identificationNumber: raw.patient__identification_number,
    };
}