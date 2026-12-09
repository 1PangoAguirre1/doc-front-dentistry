// src/lib/api/client.ts
import type { RequestOptions } from './types_core';

// src/lib/api/client.ts
const BASE_URL = import.meta.env.PUBLIC_API_URL || '/api';

function buildUrl(
  endpoint: string,
  params?: RequestOptions['params']
): string {
  const base = BASE_URL.replace(/\/+$/, '');
  const path = endpoint.replace(/^\/+/, '');
  const fullPath = `${base}/${path}`;

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'http://localhost:4321';

  const url = fullPath.startsWith('http')
    ? new URL(fullPath)
    : new URL(fullPath, origin);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return fullPath.startsWith('http')
    ? url.toString()
    : `${url.pathname}${url.search}`;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, headers, credentials, ...fetchOptions } = options;
  const url = buildUrl(endpoint, params);

  const response = await fetch(url, {
    ...fetchOptions,
    credentials: credentials ?? 'include',
    headers: {
      ...(fetchOptions.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    const message =
      body && typeof body.message === 'string'
        ? body.message
        : 'Ocurrió un error al procesar la solicitud.';

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}