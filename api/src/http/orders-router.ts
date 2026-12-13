import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { OrderCreator } from '../orders/core/creation/order-creator';
import { OrderReader } from '../orders/core/reading/order-reader';
import { OrderUpdater } from '../orders/core/updating/order-updater';
import { OrderDeleter } from '../orders/core/deletion/order-deleter';
import { OrderPageReader } from '../orders/core/paging/order-page-reader';
import { CreateOrderInput, UpdateOrderInput, Order } from '../orders/domain/models/order-inputs';
import { OrderPage, PageRequest } from '../orders/domain/models/order-page';
import { OrderNotFoundError, OrderConcurrencyError, OrderError } from '../orders/domain/errors/order-errors';
import { HttpErrorHandler } from './http-error-handler';

const orderItemSchema = z.object({
  productId: z.string().min(1),
  productName: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive()
});

const createOrderSchema = z.object({
  customerId: z.string().min(1),
  items: z.array(orderItemSchema).nonempty()
});

const updateOrderSchema = z.object({
  customerId: z.string().min(1).optional(),
  items: z.array(orderItemSchema).optional(),
  status: z.string().min(1).optional(),
  expectedVersion: z.number().int().positive()
});

const pageRequestSchema = z.object({
  cursor: z.string().optional(),
  limit: z.string().optional().transform(val => val ? parseInt(val, 10) : undefined)
});

export class OrdersRouter {
  private readonly router: Router;

  constructor(
    private readonly orderCreator: OrderCreator,
    private readonly orderReader: OrderReader,
    private readonly orderUpdater: OrderUpdater,
    private readonly orderDeleter: OrderDeleter,
    private readonly orderPageReader: OrderPageReader
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post('/orders', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const input = createOrderSchema.parse(req.body);
        const order = await this.orderCreator.create(input);
        res.status(201).json(order);
      } catch (err) {
        next(err);
      }
    });

    this.router.get('/orders', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const pageRequest = pageRequestSchema.parse(req.query);
        const request: PageRequest = {
          cursor: pageRequest.cursor,
          limit: pageRequest.limit
        };
        const page = await this.orderPageReader.readPage(request);
        res.status(200).json(page);
      } catch (err) {
        next(err);
      }
    });

    this.router.get('/orders/:orderId', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { orderId } = req.params;
        const order = await this.orderReader.getById(orderId);
        res.status(200).json(order);
      } catch (err) {
        next(err);
      }
    });

    this.router.put('/orders/:orderId', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { orderId } = req.params;
        const input = updateOrderSchema.parse(req.body);
        const order = await this.orderUpdater.update(orderId, input, input.expectedVersion);
        res.status(200).json(order);
      } catch (err) {
        next(err);
      }
    });

    this.router.delete('/orders/:orderId', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { orderId } = req.params;
        const result = await this.orderDeleter.delete(orderId);
        res.status(200).json(result);
      } catch (err) {
        next(err);
      }
    });
  }

  public getRouter(): Router {
    return this.router;
  }
}

export function createOrdersRouter(
  orderCreator: OrderCreator,
  orderReader: OrderReader,
  orderUpdater: OrderUpdater,
  orderDeleter: OrderDeleter,
  orderPageReader: OrderPageReader
): Router {
  const router = new OrdersRouter(orderCreator, orderReader, orderUpdater, orderDeleter, orderPageReader);
  return router.getRouter();
}