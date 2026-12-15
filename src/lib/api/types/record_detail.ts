
export interface ApiRecordActivity {
  category: string;
  activity_id: number;
  name: string | null;
  quantity: number | null;
  destination?: string;
  destination_name?: string;
}

export interface ApiRecordDetail {
  id: number;
  date: string;
  patient: {
    id: number;
    name: string;
    identification_number: string;
  };
  dentist: {
    id: number;
    name: string;
  };
  branch: {
    id: number;
    name: string;
  };
  consultation_type: {
    id: number;
    name: string;
  };
  diagnosis: {
    id: number;
    name: string;
  } | null;
  controlled_patient: boolean | null;
  diagnosis_exists: boolean;
  activities: ApiRecordActivity[];
}

export interface RecordActivity {
  category: string;
  activityId: number;
  name: string | null;
  quantity: number | null;
  destination?: string;
  destinationName?: string;
}

export interface RecordDetail {
  id: number;
  date: string;
  patient: {
    id: number;
    name: string;
    identificationNumber: string;
  };
  dentist: {
    id: number;
    name: string;
  };
  branch: {
    id: number;
    name: string;
  };
  consultationType: {
    id: number;
    name: string;
  };
  diagnosis: {
    id: number;
    name: string;
  } | null;
  controlledPatient: boolean | null;
  diagnosisExists: boolean;
  activities: RecordActivity[];
}
