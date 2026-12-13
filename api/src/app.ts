import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { loadConfig } from './config/env';
import { HttpErrorHandler as httpErrorHandler } from './http/http-error-handler';
import { createOrdersRouter } from './http/orders-router';
import { createOrdersServices } from './orders/infrastructure/orders-composition';

export const createApp = async (): Promise<Express> => {
    const app = express();

    // Configuración básica
    app.use(cors());
    app.use(express.json());

    // Cargar configuración
    const config = loadConfig();

    // Crear servicios de órdenes
    const ordersServices = createOrdersServices();

    // Configurar rutas
    const ordersRouter = createOrdersRouter(ordersServices);
    app.use('/orders', ordersRouter);

    // Manejo global de errores
    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
        httpErrorHandler.handle(err, req, res, next);
    });

    return app;
};