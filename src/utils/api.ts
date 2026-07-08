import type { APIRequestContext, APIResponse } from '@playwright/test';

let authToken: string | null = null;

export function setAuthToken(token: string): void {
  authToken = token;
}

export function getAuthToken(): string | null {
  return authToken;
}

export interface ApiRequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string>;
}

export async function apiRequest(
  request: APIRequestContext,
  method: string,
  url: string,
  body?: object,
  options: ApiRequestOptions = {}
): Promise<APIResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  return request.fetch(url, {
    method,
    headers,
    data: body,
    params: options.params,
  });
}
