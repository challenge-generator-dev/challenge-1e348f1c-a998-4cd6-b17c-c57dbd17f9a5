import {
  httpClient,
  type HttpClient,
  type HttpMethod,
  type HttpRequestOptions,
} from '../../../../shared/http/http-client';
import { isOrder, type Order } from '../../../../shared/models/order';
import type {
  CreateOrderInput,
  DeleteOrderResult,
  OrderPage,
  PageRequest,
  UpdateOrderInput,
} from '../../../../shared/models/order-inputs';

export const ORDERS_API_BASE_PATH = '/orders';

export interface OrdersHttpApi {
  createOrder(input: CreateOrderInput, options?: HttpRequestOptions): Promise<Order>;
  listOrders(request?: PageRequest, options?: HttpRequestOptions): Promise<OrderPage>;
  getOrder(orderId: string, options?: HttpRequestOptions): Promise<Order>;
  updateOrder(
    orderId: string,
    input: UpdateOrderInput,
    options?: HttpRequestOptions,
  ): Promise<Order>;
  deleteOrder(orderId: string, options?: HttpRequestOptions): Promise<DeleteOrderResult>;
}

interface RequestTransport {
  request?: <TResponse>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ) => Promise<TResponse>;
  get?: <TResponse>(path: string, options?: HttpRequestOptions) => Promise<TResponse>;
  post?: <TResponse>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ) => Promise<TResponse>;
  put?: <TResponse>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ) => Promise<TResponse>;
  delete?: <TResponse>(path: string, options?: HttpRequestOptions) => Promise<TResponse>;
}

async function executeRequest<TResponse>(
  client: HttpClient,
  method: HttpMethod,
  path: string,
  body?: unknown,
  options?: HttpRequestOptions,
): Promise<TResponse> {
  const transport = client as unknown as RequestTransport;

  if (typeof transport.request === 'function') {
    return transport.request<TResponse>(method, path, body, options);
  }

  if (method === 'GET' && typeof transport.get === 'function') {
    return transport.get<TResponse>(path, options);
  }

  if (method === 'POST' && typeof transport.post === 'function') {
    return transport.post<TResponse>(path, body, options);
  }

  if (method === 'PUT' && typeof transport.put === 'function') {
    return transport.put<TResponse>(path, body, options);
  }

  if (method === 'DELETE' && typeof transport.delete === 'function') {
    return transport.delete<TResponse>(path, options);
  }

  throw new Error(`El cliente HTTP no soporta la operación ${method}.`);
}

function parseOrder(payload: unknown, operation: string): Order {
  if (!isOrder(payload)) {
    throw new Error(`La respuesta de ${operation} no tiene el formato de una orden.`);
  }

  return payload;
}

function isOrderPage(payload: unknown): payload is OrderPage {
  if (typeof payload !== 'object' || payload === null) {
    return false;
  }

  const candidate = payload as { items?: unknown; nextCursor?: unknown };

  return (
    Array.isArray(candidate.items) &&
    candidate.items.every(isOrder) &&
    (candidate.nextCursor === undefined || typeof candidate.nextCursor === 'string')
  );
}

function parseOrderPage(payload: unknown): OrderPage {
  if (!isOrderPage(payload)) {
    throw new Error('La respuesta del listado no tiene el formato de una página de órdenes.');
  }

  return payload;
}

function isDeleteOrderResult(payload: unknown): payload is DeleteOrderResult {
  if (typeof payload !== 'object' || payload === null) {
    return false;
  }

  const candidate = payload as { orderId?: unknown; deleted?: unknown };

  return typeof candidate.orderId === 'string' && typeof candidate.deleted === 'boolean';
}

function parseDeleteOrderResult(payload: unknown): DeleteOrderResult {
  if (!isDeleteOrderResult(payload)) {
    throw new Error('La respuesta de eliminación no tiene el formato esperado.');
  }

  return payload;
}

function resolveOrderPath(basePath: string, orderId: string): string {
  const normalizedOrderId = orderId.trim();

  if (!normalizedOrderId) {
    throw new Error('El identificador de la orden es obligatorio.');
  }

  const normalizedBasePath = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return `${normalizedBasePath}/${encodeURIComponent(normalizedOrderId)}`;
}

export class HttpOrdersApi implements OrdersHttpApi {
  private readonly client: HttpClient;
  private readonly basePath: string;

  constructor(client: HttpClient = httpClient, basePath: string = ORDERS_API_BASE_PATH) {
    this.client = client;
    this.basePath = basePath;
  }

  async createOrder(input: CreateOrderInput, options?: HttpRequestOptions): Promise<Order> {
    const payload = await executeRequest<unknown>(
      this.client,
      'POST',
      this.basePath,
      input,
      options,
    );

    return parseOrder(payload, 'la creación de la orden');
  }

  async listOrders(request: PageRequest = {}, options?: HttpRequestOptions): Promise<OrderPage> {
    const query: NonNullable<HttpRequestOptions['query']> = { ...options?.query };
    const cursor = request.cursor?.trim();

    if (cursor) {
      query.cursor = cursor;
    }

    if (request.limit !== undefined) {
      query.limit = request.limit;
    }

    const payload = await executeRequest<unknown>(this.client, 'GET', this.basePath, undefined, {
      ...options,
      query,
    });

    return parseOrderPage(payload);
  }

  async getOrder(orderId: string, options?: HttpRequestOptions): Promise<Order> {
    const payload = await executeRequest<unknown>(
      this.client,
      'GET',
      resolveOrderPath(this.basePath, orderId),
      undefined,
      options,
    );

    return parseOrder(payload, 'la consulta de la orden');
  }

  async updateOrder(
    orderId: string,
    input: UpdateOrderInput,
    options?: HttpRequestOptions,
  ): Promise<Order> {
    const payload = await executeRequest<unknown>(
      this.client,
      'PUT',
      resolveOrderPath(this.basePath, orderId),
      input,
      options,
    );

    return parseOrder(payload, 'la actualización de la orden');
  }

  async deleteOrder(
    orderId: string,
    options?: HttpRequestOptions,
  ): Promise<DeleteOrderResult> {
    const payload = await executeRequest<unknown>(
      this.client,
      'DELETE',
      resolveOrderPath(this.basePath, orderId),
      undefined,
      options,
    );

    return parseDeleteOrderResult(payload);
  }
}

export const OrdersHttpApi = HttpOrdersApi;

export const ordersHttpApi: OrdersHttpApi = new HttpOrdersApi();

export function createOrdersHttpApi(
  client: HttpClient = httpClient,
  basePath: string = ORDERS_API_BASE_PATH,
): OrdersHttpApi {
  return new HttpOrdersApi(client, basePath);
}

export default ordersHttpApi;