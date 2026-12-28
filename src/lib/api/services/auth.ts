import { apiRequest } from '../client';
import type { ApiLoginPayload, LoginInput, LoginResponse } from '../types/auth';

export async function login(input: LoginInput): Promise<LoginResponse> {
  const payload: ApiLoginPayload = {
    identification_number: input.identificationNumber.trim(),
    password: input.password,
    ...(input.branchId !== undefined && {
      branch_id: input.branchId,
    }),
  };

  return apiRequest<LoginResponse>('/accounts/login', {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify(payload),
  });
}