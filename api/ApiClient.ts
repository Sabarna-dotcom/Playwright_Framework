import type {
  APIRequestContext,
  APIResponse,
} from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  get(path: string, headers: Record<string, string> = {}): Promise<APIResponse> {
    return this.request.get(path, { headers });
  }

  post(
    path: string,
    payload: unknown,
    headers: Record<string, string> = {},
  ): Promise<APIResponse> {
    return this.request.post(path, { data: payload, headers });
  }

  put(
    path: string,
    payload: unknown,
    headers: Record<string, string> = {},
  ): Promise<APIResponse> {
    return this.request.put(path, { data: payload, headers });
  }

  patch(
    path: string,
    payload: unknown,
    headers: Record<string, string> = {},
  ): Promise<APIResponse> {
    return this.request.patch(path, { data: payload, headers });
  }

  delete(path: string, headers: Record<string, string> = {}): Promise<APIResponse> {
    return this.request.delete(path, { headers });
  }
}
