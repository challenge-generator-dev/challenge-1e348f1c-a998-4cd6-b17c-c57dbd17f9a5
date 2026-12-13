import { OrderPage, PageRequest } from '../../domain/models/order-page';

/**
 * Puerto para consultar órdenes de manera paginada sin realizar operaciones Scan.
 * La paginación se implementa mediante Query sobre un índice secundario global
 * ordenado por fecha de creación, utilizando un cursor opaco para la navegación.
 */
export interface OrderPagePort {
    /**
     * Recupera una página de órdenes según los criterios de paginación.
     * @param request Parámetros de paginación (cursor y límite).
     * @returns Una página de órdenes con el cursor para la siguiente página.
     * @throws OrderPersistenceError Si ocurre un error de persistencia.
     */
    getOrdersPage(request: PageRequest): Promise<OrderPage>;
}