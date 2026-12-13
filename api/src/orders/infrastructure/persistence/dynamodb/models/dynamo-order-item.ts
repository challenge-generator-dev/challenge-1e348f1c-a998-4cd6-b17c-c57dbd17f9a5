import { OrderItem } from '../../../../../domain/models/order-item';

export interface DynamoOrderItem {
  PK: string; // orderId
  SK: string; // orderId (para facilitar queries por ID)
  GSI1PK: string; // customerId (para queries por cliente)
  GSI1SK: string; // createdAt (para orden cronológico)
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export function toDynamoOrderItem(orderId: string, customerId: string, createdAt: string, item: OrderItem): DynamoOrderItem {
  return {
    PK: orderId,
    SK: orderId,
    GSI1PK: `CUSTOMER#${customerId}`,
    GSI1SK: createdAt,
    productId: item.productId,
    productName: item.productName,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  };
}

export function fromDynamoOrderItem(dynamoItem: DynamoOrderItem): OrderItem {
  return {
    productId: dynamoItem.productId,
    productName: dynamoItem.productName,
    quantity: dynamoItem.quantity,
    unitPrice: dynamoItem.unitPrice,
  };
}