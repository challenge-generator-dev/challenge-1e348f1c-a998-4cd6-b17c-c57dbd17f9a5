// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useEffect, useId, useRef, useState } from 'react';
import type { OrderDeletionApiPort } from '../../application/ports/order-deletion-api-port';
import type { Order } from '../../../../shared/models/order';
import type { DeleteOrderResult } from '../../../../shared/models/order-inputs';

export interface OrderDeletionPanelProps {
  order?: Order;
  orderId?: string;
  id?: string;
  api?: OrderDeletionApiPort;
  port?: OrderDeletionApiPort;
  orderDeletionApiPort?: OrderDeletionApiPort;
  deletionPort?: OrderDeletionApiPort;
  onOrderDeleted?: (result: DeleteOrderResult) => void;
  onDeleted?: (result: DeleteOrderResult) => void;
  [key: string]: unknown;
}

function isDeletionPort(value: unknown): value is OrderDeletionApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { deleteOrder?: unknown }).deleteOrder === 'function';
}

function resolveDeletionPort(
  props: OrderDeletionPanelProps,
): OrderDeletionApiPort | undefined {
  const declaredPorts = [
    props.api,
    props.port,
    props.orderDeletionApiPort,
    props.deletionPort,
  ];

  return declaredPorts.find(isDeletionPort) ?? Object.values(props).find(isDeletionPort);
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

  return 'Error desconocido al eliminar la orden.';
}

function notifyOrderDeleted(
  props: OrderDeletionPanelProps,
  result: DeleteOrderResult,
): void {
  const callback = props.onOrderDeleted ?? props.onDeleted;

  if (typeof callback === 'function') {
    callback(result);
  }
}

export function OrderDeletionPanel(props: OrderDeletionPanelProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderDeletionPanel');
}

export default OrderDeletionPanel;