import { env } from '../../config/env';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface HttpRequestOptions {
  readonly query?: Record<string, string | number | boolean | null | undefined>;
  readonly headers?: HeadersInit;
  readonly signal?: AbortSignal;
}

export interface HttpClient {
  get<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse>;
  post<TResponse>(path: string, body?: unknown, options?: HttpRequestOptions): Promise<TResponse>;
  put<TResponse>(path: string, body?: unknown, options?: HttpRequestOptions): Promise<TResponse>;
  delete<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse>;
}

export class HttpError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly payload: unknown;

  constructor(status: number, statusText: string, payload: unknown, message?: string) {
    super(message ?? `La solicitud HTTP falló con estado ${status} ${statusText}.`);
    this.name = 'HttpError';
    this.status = status;
    this.statusText = statusText;
    this.payload = payload;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

function buildRequestUrl(
  baseUrl: string,
  path: string,
  query?: HttpRequestOptions['query'],
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === '') {
        continue;
      }
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function readResponsePayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const responseText = await response.text();
  if (!responseText) {
    return undefined;
  }

  const contentType = response.headers.get('Content-Type')?.toLowerCase() ?? '';
  if (!contentType.includes('application/json')) {
    return responseText;
  }

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    throw new HttpError(
      response.status,
      response.statusText,
      responseText,
      'El servidor devolvió una respuesta JSON inválida.',
    );
  }
}

async function request<TResponse>(
  fetchImplementation: typeof fetch,
  baseUrl: string,
  method: HttpMethod,
  path: string,
  body: unknown,
  options?: HttpRequestOptions,
): Promise<TResponse> {
  const headers = new Headers(options?.headers);
  headers.set('Accept', 'application/json');

  const requestInit: RequestInit = {
    method,
    headers,
    signal: options?.signal,
  };

  if (body !== undefined) {
    headers.set('Content-Type', 'application/json');
    requestInit.body = JSON.stringify(body);
  }

  const requestUrl = buildRequestUrl(baseUrl, path, options?.query);
  const response = await fetchImplementation(requestUrl, requestInit);
  const payload = await readResponsePayload(response);

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText, payload);
  }

  return payload as TResponse;
}

export function createHttpClient(
  baseUrl: string,
  fetchImplementation?: typeof fetch,
): HttpClient {
  const availableFetch = fetchImplementation ?? globalThis.fetch;

  if (typeof availableFetch !== 'function') {
    throw new Error('El entorno actual no dispone de una implementación de fetch.');
  }

  const executeFetch = availableFetch.bind(globalThis) as typeof fetch;

  return {
    get<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'GET', path, undefined, options);
    },
    post<TResponse>(
      path: string,
      body?: unknown,
      options?: HttpRequestOptions,
    ): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'POST', path, body, options);
    },
    put<TResponse>(
      path: string,
      body?: unknown,
      options?: HttpRequestOptions,
    ): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'PUT', path, body, options);
    },
    delete<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'DELETE', path, undefined, options);
    },
  };
}

export const httpClient: HttpClient = createHttpClient(env.apiBaseUrl);