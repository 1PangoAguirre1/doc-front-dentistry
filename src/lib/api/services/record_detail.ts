import { apiRequest } from "../client";
import type { ApiRecordDetail, RecordDetail } from "../types/record_detail";
import { toRecordDetail } from "./utils/mapper";

export async function getRecordDetail(
  recordId: number,
): Promise<RecordDetail> {
  const response = await apiRequest<ApiRecordDetail>(
    `/records/${recordId}`,
    {
      method: "GET",
    },
  );

  return toRecordDetail(response);
}