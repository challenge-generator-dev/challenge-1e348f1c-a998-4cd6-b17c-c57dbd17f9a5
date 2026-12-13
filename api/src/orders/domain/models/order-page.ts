import { Order } from './order';

export interface PageRequest {
  cursor?: string;
  limit?: number;
}

export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}