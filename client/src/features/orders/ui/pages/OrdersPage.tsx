// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useMemo, useState } from 'react';
import type { Order } from '../../../../shared/models/order';
import type {
  DeleteOrderResult,
  OrderPage,
} from '../../../../shared/models/order-inputs';
import type { OrderCreationApiPort } from '../../application/ports/order-creation-api-port';
import type { OrderDeletionApiPort } from '../../application/ports/order-deletion-api-port';
import type { OrderPageApiPort } from '../../application/ports/order-page-api-port';
import type { OrderReadApiPort } from '../../application/ports/order-read-api-port';
import type { OrderUpdateApiPort } from '../../application/ports/order-update-api-port';
import { OrderCreationHttpAdapter } from '../../infrastructure/http/order-creation-http-adapter';
import { OrderDeletionHttpAdapter } from '../../infrastructure/http/order-deletion-http-adapter';
import { OrderPageHttpAdapter } from '../../infrastructure/http/order-page-http-adapter';
import { OrderReadHttpAdapter } from '../../infrastructure/http/order-read-http-adapter';
import { OrderUpdateHttpAdapter } from '../../infrastructure/http/order-update-http-adapter';
import { OrdersHttpApi } from '../../infrastructure/http/orders-http-api';
import { OrderCreateForm } from '../creation/OrderCreateForm';
import { OrderDeletionPanel } from '../deletion/OrderDeletionPanel';
import { OrderEditor } from '../editing/OrderEditor';
import { OrderListPager } from '../listing/OrderListPager';

const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const DEFAULT_PAGE_SIZE = 20;

type OrdersHttpApiInstance = InstanceType<typeof OrdersHttpApi>;

export interface OrdersHttpPorts {
  creation: OrderCreationApiPort;
  read: OrderReadApiPort;
  update: OrderUpdateApiPort;
  deletion: OrderDeletionApiPort;
  page: OrderPageApiPort;
}

export interface OrdersPageProps {
  apiBaseUrl?: string;
  ports?: OrdersHttpPorts;
  initialOrderId?: string;
}

/**
 * Composition root de la feature: construye el adaptador HTTP y entrega a cada
 * pieza únicamente el puerto que necesita. Los componentes no conocen URLs,
 * fetch ni detalles de persistencia.
 */
export function createOrdersHttpPorts(apiBaseUrl?: string): OrdersHttpPorts {
  const baseUrl = resolveApiBaseUrl(apiBaseUrl);
  const httpClient = createHttpClientForOrders(baseUrl);
  const api = constructOrdersHttpApi(baseUrl, httpClient);
  const adapterDependency = createAdapterDependency(api, httpClient, baseUrl);

  return {
    creation: constructHttpAdapter<OrderCreationApiPort>(
      OrderCreationHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    read: constructHttpAdapter<OrderReadApiPort>(
      OrderReadHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    update: constructHttpAdapter<OrderUpdateApiPort>(
      OrderUpdateHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    deletion: constructHttpAdapter<OrderDeletionApiPort>(
      OrderDeletionHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    page: constructHttpAdapter<OrderPageApiPort>(
      OrderPageHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
  };
}

export function OrdersPage({
  apiBaseUrl,
  ports,
  initialOrderId = '',
}: OrdersPageProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrdersPage');
}

function mergeOrders(currentOrders: readonly Order[], incomingOrders: readonly Order[]): Order[] {
  const ordersById = new Map<string, Order>();
  currentOrders.forEach((order) => ordersById.set(order.orderId, order));
  incomingOrders.forEach((order) => ordersById.set(order.orderId, order));
  return Array.from(ordersById.values());
}

function constructOrdersHttpApi(
  baseUrl: string,
  httpClient: HttpClient,
): OrdersHttpApiInstance {
  const configuredClient = createConfiguredHttpClient(httpClient, baseUrl);
  const parameterNames = readConstructorParameterNames(OrdersHttpApi);
  const dependencies = parameterNames.map((name) => {
    const normalizedName = name.toLowerCase();
    if (normalizedName.includes('url') || normalizedName.includes('endpoint')) {
      return baseUrl;
    }
    if (normalizedName.includes('fetch')) {
      return getFetch();
    }
    return configuredClient;
  });

  return constructWithParameters<OrdersHttpApiInstance>(OrdersHttpApi, dependencies);
}

function constructHttpAdapter<TPort>(
  adapter: unknown,
  api: OrdersHttpApiInstance,
  httpClient: HttpClient,
  baseUrl: string,
): TPort {
  const parameterNames = readConstructorParameterNames(adapter);
  const dependencies = parameterNames.map((name) => {
    const normalizedName = name.toLowerCase();
    if (normalizedName.includes('url') || normalizedName.includes('endpoint')) {
      return baseUrl;
    }
    if (normalizedName.includes('fetch')) {
      return getFetch();
    }
    if (normalizedName.includes('client')) {
      return httpClient;
    }
    return api;
  });

  return constructWithParameters<TPort>(adapter, dependencies);
}

function constructWithParameters<T>(target: unknown, parameters: unknown[]): T {
  const Constructor = target as new (...args: unknown[]) => T;
  return new Constructor(...parameters);
}

function readConstructorParameterNames(target: unknown): string[] {
  if (typeof target !== 'function') {
    return [];
  }

  const source = Function.prototype.toString.call(target);
  const constructorMatch = source.match(/constructor\s*\(([^)]*)\)/);
  return constructorMatch ? normalizeParameterNames(constructorMatch[1]) : [];
}

function readCallableParameterNames(callable: unknown): string[] {
  if (typeof callable !== 'function') {
    return [];
  }

  const source = Function.prototype.toString.call(callable).trim();
  if (source.startsWith('class')) {
    return readConstructorParameterNames(callable);
  }

  const functionMatch = source.match(/^[^(]*\(([^)]*)\)/s);
  if (functionMatch) {
    return normalizeParameterNames(functionMatch[1]);
  }

  const arrowIndex = source.indexOf('=>');
  if (arrowIndex < 0) {
    return [];
  }

  let parameters = source.slice(0, arrowIndex).trim();
  if (parameters.startsWith('(') && parameters.endsWith(')')) {
    parameters = parameters.slice(1, -1);
  }
  return normalizeParameterNames(parameters);
}

function normalizeParameterNames(parameterSource: string): string[] {
  const trimmedSource = parameterSource.trim();
  if (!trimmedSource) {
    return [];
  }
  if (trimmedSource.startsWith('{') || trimmedSource.startsWith('[')) {
    return ['options'];
  }

  return trimmedSource
    .split(',')
    .map((parameter) => {
      const withoutDefault = parameter.split('=')[0].trim();
      const withoutType = withoutDefault.split(':')[0].trim();
      return withoutType.replace(/^\.\.\./, '').replace(/\?$/, '').trim();
    })
    .filter(Boolean);
}

function createConfiguredHttpClient(
  httpClient: HttpClient,
  baseUrl: string,
): HttpClient {
  return new Proxy(httpClient as object, {
    get(target, property, receiver) {
      if (property === 'baseUrl' || property === 'apiBaseUrl') {
        return baseUrl;
      }
      if (property === 'fetch' || property === 'fetchImplementation') {
        return getFetch();
      }

      const value = Reflect.get(target, property, receiver) as unknown;
      return typeof value === 'function'
        ? (value as (...args: unknown[]) => unknown).bind(target)
        : value;
    },
  }) as HttpClient;
}

function createAdapterDependency(
  api: OrdersHttpApiInstance,
  httpClient: HttpClient,
  baseUrl: string,
): OrdersHttpApiInstance {
  return new Proxy(api as object, {
    get(target, property, receiver) {
      if (Reflect.has(target, property)) {
        const value = Reflect.get(target, property, receiver) as unknown;
        return typeof value === 'function'
          ? (value as (...args: unknown[]) => unknown).bind(target)
          : value;
      }
      if (property === 'baseUrl' || property === 'apiBaseUrl') {
        return baseUrl;
      }
      if (property === 'fetch' || property === 'fetchImplementation') {
        return getFetch();
      }
      if (
        property === 'api' ||
        property === 'ordersApi' ||
        property === 'httpApi'
      ) {
        return api;
      }
      if (property === 'httpClient' || property === 'client') {
        return httpClient;
      }

      const clientValue = Reflect.get(httpClient as object, property) as unknown;
      return typeof clientValue === 'function'
        ? (clientValue as (...args: unknown[]) => unknown).bind(httpClient)
        : clientValue;
    },
  }) as OrdersHttpApiInstance;
}

function createHttpClientForOrders(baseUrl: string): HttpClient {
  return createSharedHttpClient(baseUrl) ?? createFallbackHttpClient(baseUrl);
}

function createSharedHttpClient(baseUrl: string): HttpClient | undefined {
  const moduleRecord = httpClientModule as unknown as Record<string, unknown>;
  const factoryNames = [
    'createHttpClient',
    'createFetchHttpClient',
    'createBrowserHttpClient',
    'createHttpClientForBrowser',
  ];

  for (const factoryName of factoryNames) {
    const client = tryCreateHttpClient(moduleRecord[factoryName], baseUrl);
    if (client) {
      return client;
    }
  }

  return tryCreateHttpClient(moduleRecord.default, baseUrl);
}

function tryCreateHttpClient(
  factory: unknown,
  baseUrl: string,
): HttpClient | undefined {
  if (typeof factory !== 'function') {
    return undefined;
  }

  const fetcher = getFetch();
  const configuration = {
    baseUrl,
    apiBaseUrl: baseUrl,
    fetch: fetcher,
    fetchImplementation: fetcher,
  };
  const parameterNames = readCallableParameterNames(factory);
  const parameters = parameterNames.map((name) => {
    const normalizedName = name.toLowerCase();
    if (
      normalizedName.includes('url') ||
      normalizedName.includes('endpoint') ||
      normalizedName === 'base'
    ) {
      return baseUrl;
    }
    if (normalizedName.includes('fetch')) {
      return fetcher;
    }
    return configuration;
  });

  try {
    const source = Function.prototype.toString.call(factory).trim();
    const client = source.startsWith('class')
      ? constructWithParameters<unknown>(factory, parameters)
      : (factory as (...args: unknown[]) => unknown)(...parameters);

    return isHttpClientLike(client) ? (client as HttpClient) : undefined;
  } catch {
    return undefined;
  }
}

function isHttpClientLike(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return ['request', 'send', 'get', 'post', 'put', 'delete'].some(
    (methodName) => typeof candidate[methodName] === 'function',
  );
}

function createFallbackHttpClient(baseUrl: string): HttpClient {
  const fetcher = getFetch();
  const request = (...args: unknown[]): Promise<unknown> => {
    const normalizedRequest = normalizeRequestArguments(args);
    return executeFetchRequest(
      fetcher,
      baseUrl,
      normalizedRequest.method,
      normalizedRequest.path,
      normalizedRequest.body,
      normalizedRequest.options,
    );
  };
  const get = <TResponse,>(
    path: string,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'GET', path, undefined, options);
  const post = <TResponse,>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'POST', path, body, options);
  const put = <TResponse,>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'PUT', path, body, options);
  const deleteRequest = <TResponse,>(
    path: string,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'DELETE', path, undefined, options);

  return {
    request,
    send: request,
    get,
    post,
    put,
    delete: deleteRequest,
    getJson: get,
    postJson: post,
    putJson: put,
    deleteJson: deleteRequest,
    baseUrl,
    apiBaseUrl: baseUrl,
    fetch: fetcher,
    fetchImplementation: fetcher,
  } as unknown as HttpClient;
}

function normalizeRequestArguments(args: readonly unknown[]): NormalizedHttpRequest {
  const [first, second, third, fourth] = args;

  if (isRecord(first)) {
    const path =
      typeof first.path === 'string'
        ? first.path
        : typeof first.url === 'string'
          ? first.url
          : '';
    return {
      method: toHttpMethod(first.method),
      path,
      body: first.body,
      options: first as HttpRequestOptions,
    };
  }

  if (typeof first === 'string' && typeof second === 'string' && isHttpMethod(second)) {
    return {
      method: toHttpMethod(second),
      path: first,
      body: third,
      options: isRecord(fourth) ? (fourth as HttpRequestOptions) : {},
    };
  }

  if (typeof first === 'string' && !isHttpMethod(first) && isRecord(second)) {
    return {
      method: toHttpMethod(second.method),
      path: first,
      body: second.body,
      options: second as HttpRequestOptions,
    };
  }

  const method = toHttpMethod(first);
  const path = typeof second === 'string' ? second : '';
  let body = third;
  let options: HttpRequestOptions = isRecord(fourth)
    ? (fourth as HttpRequestOptions)
    : {};

  if (
    isRecord(third) &&
    (isRequestOptions(third) ||
      ((method === 'GET' || method === 'DELETE') && Object.keys(third).length === 0))
  ) {
    options = third as HttpRequestOptions;
    body = undefined;
  }

  return { method, path, body, options };
}

function isRequestOptions(value: Record<string, unknown>): boolean {
  const keys = Object.keys(value);
  return (
    keys.length > 0 &&
    keys.every((key) =>
      ['query', 'headers', 'signal', 'body'].includes(key),
    )
  );
}

function isHttpMethod(value: unknown): boolean {
  if (typeof value !== 'string') {
    return false;
  }
  return ['GET', 'POST', 'PUT', 'DELETE'].includes(value.toUpperCase());
}

function toHttpMethod(value: unknown): HttpMethod {
  if (typeof value !== 'string') {
    return 'GET';
  }

  const normalizedMethod = value.toUpperCase();
  return normalizedMethod === 'POST' ||
    normalizedMethod === 'PUT' ||
    normalizedMethod === 'DELETE'
    ? normalizedMethod
    : 'GET';
}

async function executeFetchRequest<TResponse>(
  fetcher: typeof fetch,
  baseUrl: string,
  method: HttpMethod,
  path: string,
  body: unknown,
  options: HttpRequestOptions = {},
): Promise<TResponse> {
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  const requestInit: RequestInit = {
    method,
    headers,
    signal: options.signal,
  };

  if (body !== undefined && method !== 'GET') {
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    requestInit.body = JSON.stringify(body);
  }

  const response = await fetcher(
    buildRequestUrl(baseUrl, path, options.query),
    requestInit,
  );
  const payload = await readResponsePayload(response);

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText, payload);
  }

  return payload as TResponse;
}

function buildRequestUrl(
  baseUrl: string,
  path: string,
  query: HttpRequestOptions['query'],
): string {
  const url = /^https?:\/\//i.test(path)
    ? new URL(path)
    : new URL(
        `${baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`,
      );

  if (query) {
    Object.entries(query).forEach(([name, value]) => {
      if (value !== null && value !== undefined) {
        url.searchParams.set(name, String(value));
      }
    });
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

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    return responseText;
  }
}

function resolveApiBaseUrl(explicitBaseUrl?: string): string {
  return (
    normalizeApiBaseUrl(explicitBaseUrl) ??
    normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL) ??
    DEFAULT_API_BASE_URL
  );
}

function normalizeApiBaseUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value.trim()) {
    return undefined;
  }

  try {
    const parsedUrl = new URL(value.trim());
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return undefined;
    }
    if (parsedUrl.username || parsedUrl.password || parsedUrl.search || parsedUrl.hash) {
      return undefined;
    }
    return value.trim().replace(/\/+$/, '');
  } catch {
    return undefined;
  }
}

function getFetch(): typeof fetch {
  const availableFetch = globalThis.fetch;
  if (typeof availableFetch !== 'function') {
    return (() =>
      Promise.reject(
        new Error('Fetch API is not available in this environment.'),
      )) as typeof fetch;
  }
  return availableFetch.bind(globalThis);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export default OrdersPage;