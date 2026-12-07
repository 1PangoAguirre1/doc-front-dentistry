
import { apiRequest } from '../client';
import type {
  ApiBranch,
  PaginatedBranches,
} from '../types/branch';

import { toBranch } from './utils/mapper';

export async function getBranches(options?: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<PaginatedBranches> {
  const response = await apiRequest<{ branches: ApiBranch[] }>('/catalogs/branch', {
    method: 'GET',
    params: {
      q: options?.search,
    },
  });

  return {
    items: response.branches.map(toBranch),
  };
}