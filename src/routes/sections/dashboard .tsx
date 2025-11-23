import { lazy } from 'react';

import AuthPage from '../../components/customize/auth-page';

// ----------------------------------------------------------------------

const IndexPage = lazy(() => import('src/pages/managements/app'));
const PatientPage = lazy(() => import('src/pages/managements/patient'));
const OPDPage = lazy(() => import('src/pages/managements/opd'));
const IDPPage = lazy(() => import('src/pages/managements/idp'));
const VisitsPage = lazy(() => import('src/pages/managements/visits'));
const LaboratoryPage = lazy(() => import('src/pages/managements/laboratory'));
const Index = lazy(() => import('src/pages/patients/index'));

// ----------------------------------------------------------------------

export const dashboardRoutes = [
  {
    path: 'management',
    element: <AuthPage />,
    children: [
      { element: <IndexPage />, index: true },
      { path: 'patients', element: <PatientPage /> },
      { path: 'odp', element: <OPDPage /> },
      { path: 'idp', element: <IDPPage /> },
      { path: 'laboratories', element: <LaboratoryPage /> },
      { path: 'visits', element: <VisitsPage /> },
      { path: 'index', element: <Index /> },
    ],
  },
];
