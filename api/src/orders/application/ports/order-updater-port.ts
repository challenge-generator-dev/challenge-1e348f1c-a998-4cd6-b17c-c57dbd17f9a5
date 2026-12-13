import { UpdateOrderInput } from '../../domain/models/order-inputs';
import { Order } from '../../domain/models/order';

/**
 * Puerto de actualización para modificar órdenes existentes en el almacenamiento.
 * Define el contrato que los adaptadores de persistencia deben implementar
 * para permitir la actualización condicional de órdenes basada en su versión.
 */
export interface OrderUpdatePort {
    /**
     * Actualiza una orden existente con los cambios proporcionados.
     * @param order Orden con los cambios aplicados (debe incluir orderId y version actualizada).
     * @param expectedVersion Versión esperada para validar concurrencia.
     * @returns La orden actualizada.
     * @throws OrderConcurrencyError Si la versión esperada no coincide con la versión almacenada.
     * @throws OrderPersistenceError Si ocurre un error de persistencia no recuperable.
     */
    update(order: Order, expectedVersion: number): Promise<Order>;
}