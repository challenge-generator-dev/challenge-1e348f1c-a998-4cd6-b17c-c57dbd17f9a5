import { OrderPagePort } from '../../application/ports/order-page-port';
import { PageRequest, OrderPage } from '../../domain/models/order-page';
import { OrderError } from '../../domain/errors/order-errors';

export class OrderPageReader {
    private readonly DEFAULT_LIMIT = 10;
    private readonly MAX_LIMIT = 50;

    constructor(private readonly orderPagePort: OrderPagePort) {}

    async readPage(request: PageRequest): Promise<OrderPage> {
        this.validatePageRequest(request);
        const normalizedRequest = {
            cursor: request.cursor,
            limit: this.normalizeLimit(request.limit)
        };
        return this.orderPagePort.getOrdersPage(normalizedRequest);
    }

    private validatePageRequest(request: PageRequest): void {
        if (request.limit !== undefined && (request.limit < 1 || request.limit > this.MAX_LIMIT)) {
            throw new OrderError(`Limit must be between 1 and ${this.MAX_LIMIT}`);
        }
        if (request.cursor !== undefined) {
            try {
                this.decodeCursor(request.cursor);
            } catch {
                throw new OrderError('Invalid cursor format');
            }
        }
    }

    private normalizeLimit(limit?: number): number {
        if (limit === undefined) {
            return this.DEFAULT_LIMIT;
        }
        return Math.min(limit, this.MAX_LIMIT);
    }

    private decodeCursor(cursor: string): string {
        try {
            return Buffer.from(cursor, 'base64url').toString('utf-8');
        } catch {
            throw new Error('Invalid cursor encoding');
        }
    }
}