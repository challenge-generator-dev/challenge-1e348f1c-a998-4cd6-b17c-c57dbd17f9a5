// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { OrderCreationApiPort } from '../../application/ports/order-creation-api-port';
import type { Order, OrderItem } from '../../../../shared/models/order';
import { validateCreateOrderInput } from '../../../../shared/models/order-inputs';
import type { CreateOrderInput } from '../../../../shared/models/order-inputs';

interface OrderItemDraft {
  productId: string;
  productName: string;
  quantity: string;
  unitPrice: string;
}

export interface OrderCreateFormProps {
  api?: OrderCreationApiPort;
  port?: OrderCreationApiPort;
  orderCreationApiPort?: OrderCreationApiPort;
  creationPort?: OrderCreationApiPort;
  onOrderCreated?: (order: Order) => void;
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

function isOrderCreationPort(value: unknown): value is OrderCreationApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { createOrder?: unknown }).createOrder === 'function';
}

function resolveCreationPort(props: OrderCreateFormProps): OrderCreationApiPort | undefined {
  const declaredPorts = [
    props.api,
    props.port,
    props.orderCreationApiPort,
    props.creationPort,
  ];
  const declaredPort = declaredPorts.find(isOrderCreationPort);

  return declaredPort ?? Object.values(props).find(isOrderCreationPort);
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

  return 'Error desconocido al crear la orden.';
}

function notifyOrderCreated(props: OrderCreateFormProps, order: Order): void {
  const callback = props.onOrderCreated ?? props.onSuccess ?? props.onCreated;

  if (typeof callback === 'function') {
    (callback as (createdOrder: Order) => void)(order);
  }
}

function toOrderItems(drafts: readonly OrderItemDraft[]): OrderItem[] {
  return drafts.map((draft) => ({
    productId: draft.productId.trim(),
    productName: draft.productName.trim(),
    quantity: Number(draft.quantity),
    unitPrice: Number(draft.unitPrice),
  }));
}

export function OrderCreateForm(props: OrderCreateFormProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderCreateForm');
}

export default OrderCreateForm;