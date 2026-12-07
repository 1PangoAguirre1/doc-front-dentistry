export interface LoginInput {
  identificationNumber: string;
  password: string;
  branchId: number;
}

export interface ApiLoginPayload {
  identification_number: string;
  password: string;
  branch_id: number;
}

export interface LoginResponse {
  message?: string;
  dentist: {
    id?: number;
    name: string;
  };
}