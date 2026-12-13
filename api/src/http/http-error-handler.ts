import { Request, Response, NextFunction } from 'express';
import {
  OrderError,
  OrderNotFoundError,
  OrderConcurrencyError,
  OrderPersistenceError
} from '../orders/domain/errors/order-errors';

export class HttpErrorHandler {
  static handle(err: Error, req: Request, res: Response, next: NextFunction): void {
    if (err instanceof OrderNotFoundError) {
      res.status(404).json({
        error: 'OrderNotFound',
        message: err.message,
        details: { orderId: err.message.split(' ')[1] }
      });
      return;
    }

    if (err instanceof OrderConcurrencyError) {
      res.status(409).json({
        error: 'ConcurrencyConflict',
        message: err.message,
        details: {
          orderId: err.orderId,
          expectedVersion: err.expectedVersion,
          actualVersion: err.actualVersion
        }
      });
      return;
    }

    if (err instanceof OrderPersistenceError) {
      res.status(500).json({
        error: 'PersistenceError',
        message: 'Error persisting order',
        details: { originalMessage: err.message }
      });
      return;
    }

    if (err instanceof OrderError) {
      res.status(400).json({
        error: 'OrderValidationError',
        message: err.message
      });
      return;
    }

    // Fallback para errores no manejados
    res.status(500).json({
      error: 'InternalServerError',
      message: 'An unexpected error occurred',
      details: { originalError: err.message }
    });
  }
}