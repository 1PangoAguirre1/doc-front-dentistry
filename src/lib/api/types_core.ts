export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

export interface GetDashboardPersonalOptions {
  page?: number;
  limit?: number;
  search?: string | number;
  startDate?: string;
  endDate?: string;
  dentistId?: number;
}

export type GetDashboardGroupOptions = Pick<
  GetDashboardPersonalOptions,
  "startDate" | "endDate"
>;