export interface CreateRecordPayload {
  patient: { identification: string; name: string };
  attention: {
    consultationTypeId: number;
    diagnosisId: number | null;
    priority: string[];
    riskManagement: string[];
    controlled: boolean;
  };
  activities: {
    category: string;
    activityId: string;
    name: string;
    value: number | boolean | string;
  }[];
}

export interface DeleteRecordPayload {
  recordId: number
}
