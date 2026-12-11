import type { RecordPayload as BaseRecordPayload } from '../types/records';

export type RecordPayload = BaseRecordPayload & {
  manualDatetime?: string;
};

const RECORDS_URL = '/api/records/';

export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(`HTTP ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

/** No asume que la respuesta sea JSON (5xx en HTML, 204, etc.). */
async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (text === '') return null;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

export async function createRecord(payload: RecordPayload): Promise<unknown> {
  const response = await fetch(RECORDS_URL, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const body = await parseBody(response);
  if (!response.ok) throw new ApiError(response.status, body);

  return body;
}
