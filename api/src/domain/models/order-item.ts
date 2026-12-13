import { z } from 'zod';

export const OrderItemSchema = z.object({
  productId: z.string().nonempty(),
  productName: z.string().nonempty(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive()
});

export type OrderItem = z.infer<typeof OrderItemSchema>;