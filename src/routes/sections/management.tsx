import { lazy } from 'react';

import AuthPage from 'src/components/customize/auth-page';

import { paths } from '../paths';

// ----------------------------------------------------------------------

const IndexPage = lazy(() => import('src/pages/managements/app'));
const PatientPage = lazy(() => import('src/pages/managements/patient'));
const VitalSignPage = lazy(() => import('src/pages/managements/vital-sign'));
const ODPPage = lazy(() => import('src/pages/managements/opd'));
const IDPPage = lazy(() => import('src/pages/managements/idp'));
const TreatmentPage = lazy(() => import('src/pages/managements/treatment'));
const ManagementPage = lazy(() => import('src/pages/managements/management'));
const LaboratoryPage = lazy(() => import('src/pages/managements/laboratory'));
const VisitPage = lazy(() => import('src/pages/managements/visits'));
const BriefTreatmentPage = lazy(() => import('src/pages/managements/brief-treatment'));
const BriefTreatmentDetails = lazy(() => import('src/sections/management/brief-treatment/brief-treatment-details'));
const PatientVisitPage = lazy(() => import('src/pages/managements/patient-visit'));
const PatientVitalSignPage = lazy(() => import('src/pages/managements/patient-vital-sign'));
const PatientPaymentPage = lazy(() => import('src/pages/managements/patient-payment'));
const PatientReminderPage = lazy(() => import('src/pages/managements/patient-reminder'));

// ----------------------------------------------------------------------

export const managementRoutes = [
  {
    path: paths.management.root,
    element: <AuthPage />,
    children: [
      { element: <IndexPage />, index: true },
      { path: 'patients', element: <PatientPage /> },
      { path: 'odp', element: <ODPPage /> },
      { path: 'idp', element: <IDPPage /> },
      { path: 'laboratories', element: <LaboratoryPage /> },
      {
        path: paths.management.dashboard.root,
        children: [
          {
            element: <IndexPage />,
            index: true,
          },
          {
            path: paths.management.dashboard.patientVisit,
            element: <PatientVisitPage />,
          },
          {
            path: paths.management.dashboard.patientVitalSign,
            element: <PatientVitalSignPage />,
          },
          {
            path: paths.management.dashboard.patientPayment,
            element: <PatientPaymentPage />,
          },
        ],
      },
      {
        path: 'visits',
        children: [
          {
            element: <VisitPage />,
            index: true,
          },
          {
            path: ':id',
            element: <VitalSignPage />,
          },
        ],
      },
      {
        path: 'treatments',
        children: [
          {
            element: <TreatmentPage />,
            index: true,
          },
          {
            path: ':visitId',
            element: <ManagementPage />,
          },
        ],
      },
      {
        path: paths.management.briefTreatment.root,
        children: [
          {
            element: <BriefTreatmentPage />,
            index: true,
          },
          {
            path: ':visitId',
            element: <BriefTreatmentDetails />,
          },
        ],
      },
      {
        path: paths.management.patientReminder.root,
        children: [
          { element: <PatientReminderPage />, index: true },
        ],
      },
    ],
  },
];
