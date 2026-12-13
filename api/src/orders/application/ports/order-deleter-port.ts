import { DeleteOrderResult } from '../../domain/models/order';

/**
 * Puerto de eliminación para borrar órdenes del almacenamiento.
 * Define el contrato que los adaptadores de persistencia deben implementar
 * para permitir la eliminación condicional de órdenes.
 */
export interface OrderDeletePort {
    /**
     * Elimina una orden por su identificador.
     * @param orderId Identificador único de la orden a eliminar.
     * @returns Resultado de la eliminación indicando éxito o fallo.
     * @throws OrderPersistenceError Si ocurre un error de persistencia no recuperable.
     */
    delete(orderId: string): Promise<DeleteOrderResult>;
}