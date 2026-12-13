// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { OrderReadApiPort } from '../../application/ports/order-read-api-port';
import type { OrderUpdateApiPort } from '../../application/ports/order-update-api-port';
import type { Order, OrderItem } from '../../../../shared/models/order';
import { validateUpdateOrderInput } from '../../../../shared/models/order-inputs';
import type { UpdateOrderInput } from '../../../../shared/models/order-inputs';

interface OrderItemDraft {
  productId: string;
  productName: string;
  quantity: string;
  unitPrice: string;
}

interface OrderEditorDraft {
  customerId: string;
  status: string;
  items: OrderItemDraft[];
}

export interface OrderEditorProps {
  orderId?: string;
  id?: string;
  readApi?: OrderReadApiPort;
  updateApi?: OrderUpdateApiPort;
  orderReadApiPort?: OrderReadApiPort;
  orderUpdateApiPort?: OrderUpdateApiPort;
  readPort?: OrderReadApiPort;
  updatePort?: OrderUpdateApiPort;
  onOrderUpdated?: (order: Order) => void;
  onSuccess?: (order: Order) => void;
  [key: string]: unknown;
}

function createEmptyItem(): OrderItemDraft {
  return {
    productId: '',
    productName: '',
    quantity: '1',
    unitPrice: '',
  };
}

function createEmptyDraft(): OrderEditorDraft {
  return {
    customerId: '',
    status: '',
    items: [createEmptyItem()],
  };
}

function isReadPort(value: unknown): value is OrderReadApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { getOrder?: unknown }).getOrder === 'function';
}

function isUpdatePort(value: unknown): value is OrderUpdateApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { updateOrder?: unknown }).updateOrder === 'function';
}

function resolveReadPort(props: OrderEditorProps): OrderReadApiPort | undefined {
  const declaredPorts = [props.readApi, props.orderReadApiPort, props.readPort];
  return declaredPorts.find(isReadPort) ?? Object.values(props).find(isReadPort);
}

function resolveUpdatePort(props: OrderEditorProps): OrderUpdateApiPort | undefined {
  const declaredPorts = [props.updateApi, props.orderUpdateApiPort, props.updatePort];
  return declaredPorts.find(isUpdatePort) ?? Object.values(props).find(isUpdatePort);
}

function toDraft(order: Order): OrderEditorDraft {
  const orderItems = Array.isArray(order.items) ? order.items : [];

  return {
    customerId: typeof order.customerId === 'string' ? order.customerId : '',
    status: typeof order.status === 'string' ? order.status : '',
    items:
      orderItems.length > 0
        ? orderItems.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: String(item.quantity),
            unitPrice: String(item.unitPrice),
          }))
        : [createEmptyItem()],
  };
}

function toOrderItems(drafts: readonly OrderItemDraft[]): OrderItem[] {
  return drafts.map((draft) => ({
    productId: draft.productId.trim(),
    productName: draft.productName.trim(),
    quantity: Number(draft.quantity),
    unitPrice: Number(draft.unitPrice),
  }));
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const record = error as {
    status?: unknown;
    statusCode?: unknown;
    response?: { status?: unknown };
  };

  if (typeof record.status === 'number') {
    return record.status;
  }

  if (typeof record.statusCode === 'number') {
    return record.statusCode;
  }

  return typeof record.response?.status === 'number' ? record.response.status : undefined;
}

function getErrorTokens(error: unknown): string {
  if (typeof error === 'string') {
    return error.toLowerCase();
  }

  if (error instanceof Error) {
    return `${error.name} ${error.message}`.toLowerCase();
  }

  if (typeof error === 'object' && error !== null) {
    const record = error as Record<string, unknown>;
    return ['name', 'code', 'type', 'kind', 'message']
      .map((key) => record[key])
      .filter((value): value is string => typeof value === 'string')
      .join(' ')
      .toLowerCase();
  }

  return '';
}

function isNotFoundError(error: unknown): boolean {
  const tokens = getErrorTokens(error);
  return (
    getErrorStatus(error) === 404 ||
    /ordernotfound|notfound|not found|no existe|no se encontr|404/.test(tokens)
  );
}

function isConcurrencyConflict(error: unknown): boolean {
  const tokens = getErrorTokens(error);
  return (
    getErrorStatus(error) === 409 ||
    /concurrencyconflict|conflict|conflicto|version mismatch|409/.test(tokens)
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }

  return 'Error desconocido al procesar la orden.';
}

function notifyOrderUpdated(props: OrderEditorProps, order: Order): void {
  const callback = props.onOrderUpdated ?? props.onSuccess ?? props.onUpdated;

  if (typeof callback === 'function') {
    (callback as (updatedOrder: Order) => void)(order);
  }
}

export function OrderEditor(props: OrderEditorProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderEditor');
}

export default OrderEditor;