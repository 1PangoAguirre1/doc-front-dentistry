import type { ApiBranch, Branch } from "../../types/branch";
import type { ApiCatalogActivity, CatalogActivity } from "../../types/catalog";
import type { ApiDashboardPatient, DashboardPatient } from "../../types/dashboard";
import type { ApiDentist, Dentist } from "../../types/people";
import type {
  ApiRecordDetail,
  RecordDetail,
} from "../../types/record_detail";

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
        id: raw.id,
        date: raw.date,
        name: raw.patient__name,
        identificationNumber: raw.patient__identification_number,
    };
}

export function toRecordDetail(raw: ApiRecordDetail): RecordDetail {
  return {
    id: raw.id,
    date: raw.date,
    patient: {
      id: raw.patient.id,
      name: raw.patient.name,
      identificationNumber: raw.patient.identification_number,
    },
    dentist: raw.dentist,
    branch: raw.branch,
    consultationType: raw.consultation_type,
    diagnosis: raw.diagnosis,
    controlledPatient: raw.controlled_patient,
    diagnosisExists: raw.diagnosis_exists,
    activities: raw.activities.map((activity) => ({
      category: activity.category,
      activityId: activity.activity_id,
      name: activity.name,
      quantity: activity.quantity,
      ...(activity.destination !== undefined && {
        destination: activity.destination,
      }),
      ...(activity.destination_name !== undefined && {
        destinationName: activity.destination_name,
      }),
    })),
  };
}