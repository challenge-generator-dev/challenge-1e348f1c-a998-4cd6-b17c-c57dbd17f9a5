/**
 * Puerto de lectura para recuperar órdenes desde el almacenamiento.
 * Define el contrato que los adaptadores de persistencia deben implementar
 * para permitir la consulta de órdenes por identificador.
 */
export interface OrderReadPort {
    /**
     * Recupera una orden por su identificador.
     * @param orderId Identificador único de la orden.
     * @returns La orden encontrada o null si no existe.
     * @throws OrderPersistenceError Si ocurre un error de persistencia no recuperable.
     */
    getById(orderId: string): Promise<Order | null>;
}