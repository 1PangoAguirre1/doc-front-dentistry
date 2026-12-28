export interface LoginInput {
  identificationNumber: string;
  password: string;
  branchId?: number;
}

export interface ApiLoginPayload {
  identification_number: string;
  password: string;
  branch_id?: number;
}

export interface DentistLoginResponse {
  role: 'dentist';
  dentist: {
    id: number;
    name: string;
    identificationNumber: string;
  };
}

export interface AuditorLoginResponse {
  role: 'auditor';
  auditor: {
    id: number;
    name: string;
  };
}

export type LoginResponse =
  | DentistLoginResponse
  | AuditorLoginResponse;