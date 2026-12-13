import { OrderItem } from '../../../domain/models/order';
import { DynamoOrderItem } from './models/dynamo-order-item';

export class OrderItemMapper {
    static toDomain(dynamoItem: DynamoOrderItem): OrderItem {
        return {
            productId: dynamoItem.productId,
            productName: dynamoItem.productName,
            quantity: dynamoItem.quantity,
            unitPrice: dynamoItem.unitPrice
        };
    }

    static toPersistence(domainItem: OrderItem): DynamoOrderItem {
        return {
            productId: domainItem.productId,
            productName: domainItem.productName,
            quantity: domainItem.quantity,
            unitPrice: domainItem.unitPrice
        };
    }
}