import type { ReactElement } from 'react';
import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
  useRoutes,
} from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { OrdersPage } from '../features/orders/ui/pages/OrdersPage';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/orders" replace />,
  },
  {
    path: '/orders',
    element: <OrdersPage />,
  },
  {
    path: '*',
    element: <Navigate to="/orders" replace />,
  },
];

export const routes = appRoutes;

export const router = createBrowserRouter(appRoutes);

export function AppRouter(): ReactElement {
  return <RouterProvider router={router} />;
}

export function AppRoutes(): ReactElement | null {
  return useRoutes(appRoutes);
}

export default AppRouter;