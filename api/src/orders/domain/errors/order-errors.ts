export class OrderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderError';
  }
}

export class OrderNotFoundError extends OrderError {
  constructor(orderId: string) {
    super(`Order with ID ${orderId} not found`);
    this.name = 'OrderNotFoundError';
  }
}

export class OrderConcurrencyError extends OrderError {
  constructor(orderId: string, expectedVersion: number, actualVersion: number) {
    super(`Concurrency error for order ${orderId}: expected version ${expectedVersion}, got ${actualVersion}`);
    this.name = 'OrderConcurrencyError';
  }
}

export class OrderPersistenceError extends OrderError {
  constructor(message: string) {
    super(`Persistence error: ${message}`);
    this.name = 'OrderPersistenceError';
  }
}