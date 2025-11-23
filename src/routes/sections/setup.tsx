import { lazy } from 'react';

import { RoleBasedGuard } from 'src/auth/guard';
import ChatComponent from 'src/pages/sockets/chat-component';

import { paths } from '../paths';
import AuthPage from '../../components/customize/auth-page';

// ----------------------------------------------------------------------

const IndexPage = lazy(() => import('src/pages/setup/setup'));
const UserPage = lazy(() => import('src/pages/setup/user'));
const CampusPage = lazy(() => import('src/pages/setup/campus'));
const DivisionPage = lazy(() => import('src/pages/setup/division'));
const DoctorPage = lazy(() => import('src/pages/setup/doctor'));
const ServicePage = lazy(() => import('src/pages/setup/service'));
const DiagnosisPage = lazy(() => import('src/pages/setup/diagnosis'));
const GenericsPage = lazy(() => import('src/pages/setup/generic'));
const HospitalPage = lazy(() => import('src/pages/setup/hospital'));
const ClinicPage = lazy(() => import('src/pages/setup/clinic'));
const CompositionPage = lazy(() => import('src/pages/setup/composition'));
const ClassificationPage = lazy(() => import('src/pages/setup/classification'));
const SupplierPage = lazy(() => import('src/pages/setup/supplier'));
const MainValueListPage = lazy(() => import('src/pages/setup/main-value-list'));
const MembershipTypePage = lazy(() => import('src/pages/setup/membership-type'));
const CategoryPriceListPage = lazy(() => import('src/pages/setup/category-price-list'));
const ItemPriceListPage = lazy(() => import('src/pages/setup/item-price-list'));
const RequestMapPage = lazy(() => import('src/pages/setup/request-map'));

// ----------------------------------------------------------------------

export const setupRoute = [
  {
    path: paths.setup.root,
    element: <AuthPage />,
    children: [
      { element: <IndexPage />, index: true },
      {
        path: 'users',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.user.permission]}
            children={<UserPage />}
          />
        )
      },
      {
        path: 'request-maps',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.requestMap.permission]}
            children={<RequestMapPage />}
          />
        )
      },
      {
        path: 'campuses',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.campus.permission]}
            children={<CampusPage />}
          />
        )
      },
      {
        path: 'divisions',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.division.permission]}
            children={<DivisionPage />}
          />
        )
      },
      {
        path: 'doctors',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.doctor.permission]}
            children={<DoctorPage />}
          />
        )
      },
      {
        path: 'services',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.service.permission]}
            children={<ServicePage />}
          />
        )
      },
      {
        path: 'hospitals',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.hospital.permission]}
            children={<HospitalPage />}
          />
        )
      },
      {
        path: 'clinics',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.clinic.permission]}
            children={<ClinicPage />}
          />
        )
      },
      {
        path: 'chat',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.chat.permission]}
            children={<ChatComponent />}
          />
        )
      },
      {
        path: paths.setup.membership.root,
        children: [
          {
            index: true,
            element: (
              <IndexPage />
            )
          },
          {
            path: paths.setup.membership.type.root,
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.membership.type.permission]}
                children={<MembershipTypePage />}
              />
            )
          },
          {
            path: paths.setup.membership.categoryPriceList.root,
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.membership.categoryPriceList.permission]}
                children={<CategoryPriceListPage />}
              />
            )
          },
          {
            path: paths.setup.membership.itemPriceList.root,
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.membership.itemPriceList.permission]}
                children={<ItemPriceListPage />}
              />
            )
          }
        ]
      },

      {
        path: 'main-value-lists',
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.setup.mainValueList.permission]}
            children={<MainValueListPage />}
          />
        )
      },

      // Master Lists
      {
        path: 'master-lists',
        children: [
          {
            index: true,
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.masterList.supplier.permission]}
                children={<SupplierPage />}
              />
            ),
          },
          {
            path: 'supplier',
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.masterList.supplier.permission]}
                children={<SupplierPage />}
              />
            ),
          },
          {
            path: 'generic',
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.masterList.supplier.permission]}
                children={<GenericsPage />}
              />
            ),
          },
          {
            path: 'diagnosis',
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.masterList.supplier.permission]}
                children={<DiagnosisPage />}
              />
            ),
          },
          {
            path: 'composition',
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.masterList.supplier.permission]}
                children={<CompositionPage />}
              />
            ),
          },
          {
            path: 'classification',
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.setup.masterList.supplier.permission]}
                children={<ClassificationPage />}
              />
            ),
          },
        ],
      },
    ],
  },
];
