export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderId: string;
  customerId: string;
  items: OrderItem[];
  status: string;
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface DeleteOrderResult {
  orderId: string;
  deleted: boolean;
}