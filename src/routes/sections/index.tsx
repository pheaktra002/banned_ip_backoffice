import { Navigate, useRoutes } from 'react-router-dom';

import { PATH_AFTER_LOGIN } from 'src/config-global';

import { mainRoutes } from './main';
import { authRoutes } from './auth';
import { setupRoute } from './setup';
import { reportRoutes } from './report';
import { cashierRoutes } from './casheir';
import { profileRoutes } from './profile';
import { pharmacyRoutes } from './pharmacy';
import { managementRoutes } from './management';
import { laboratoryRoutes } from './laboratory';
// ----------------------------------------------------------------------

export default function Router() {
  return useRoutes([
    {
      path: '/',
      element: <Navigate to={PATH_AFTER_LOGIN} replace />,
    },

    // Auth routes
    ...authRoutes,

    // Cashier routes
    ...cashierRoutes,

    // Laboratory routes
    ...laboratoryRoutes,

    // Main routes
    ...mainRoutes,

    // Management routes
    ...managementRoutes,

    // Pharmacy routes
    ...pharmacyRoutes,

    // Profile routes
    ...profileRoutes,

    // Report routes
    ...reportRoutes,

    // setup routes
    ...setupRoute,

    // No match 404
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
