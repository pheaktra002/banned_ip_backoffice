import { lazy } from 'react';

import { RoleBasedGuard } from 'src/auth/guard';

import AuthPage from 'src/components/customize/auth-page';

import { ItemType } from 'src/types/item-type';

import { paths } from '../paths';

// ----------------------------------------------------------------------

const IndexPage = lazy(() => import('src/pages/managements/app'));
const LaboratoryTestPage = lazy(() => import('src/pages/laboratory/laboratory-test'));
const RequestTestPage = lazy(() => import('src/pages/laboratory/request-test'));
const RequestTestDetailPage = lazy(
  () => import('src/sections/laboratory/request-test/request-test-detail-view')
);
const RequestResultPage = lazy(
  () => import('src/sections/laboratory/request-result/request-result')
);
const TestValiationPage = lazy(() => import('src/pages/laboratory/test-validation'));
const TestValidationDetailPage = lazy(
  () => import('src/sections/laboratory/test-validation/test-validation-view')
);

const ListStockPage = lazy(() => import('src/pages/pharmacy/list-stock'));
const StockInIndexPage = lazy(() => import('src/sections/pharmacy/stock-in/stock-in-index'));

const MachineTestPage = lazy(() => import('src/pages/laboratory/machine-test'));
const MachineMapperPage = lazy(() => import('src/pages/laboratory/machine-mapper'));
const OtherDistributeIndexPage = lazy(
  () => import('src/sections/laboratory/other-distribute/other-distribute-index')
);
const OtherDispensaryDetailPage = lazy(
  () => import('src/sections/laboratory/other-dispensary-invoice/detail')
);
const LaboratoryItemPage = lazy(() => import('src/pages/laboratory/laboratory-item'));
const StockAdjustmentPage = lazy(
  () => import('src/pages/laboratory/stock/stock-adjustment')
);
const StockAdjustmentDetailPage = lazy(
  () => import('src/sections/laboratory/stock-adjustment/detail/stock-adjustment-detail-index')
);

// ----------------------------------------------------------------------

export const laboratoryRoutes = [
  {
    path: paths.laboratory.root,
    element: <AuthPage />,
    children: [
      { element: <IndexPage />, index: true },
      {
        path: paths.laboratory.item.root,
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.laboratory.item.permission]}
            children={<LaboratoryItemPage />}
          />
        )
      },
      {
        path: paths.laboratory.listStock.root,
        children: [
          {
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.listStock.permission]}
                children={<ListStockPage stockListType={ItemType.LABORATORY_MATERIAL} />}
              />
            ),
            index: true
          },
          {
            path: paths.laboratory.listStock.detail(':stockId'),
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.listStock.permission]}
                children={<StockInIndexPage stockListType={ItemType.LABORATORY_MATERIAL} />}
              />
            ),
          },
        ],
      },
      {
        path: paths.laboratory.test.root,
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.laboratory.test.permission]}
            children={<LaboratoryTestPage />}
          />
        )
      },
      {
        path: paths.laboratory.requestTest.root,
        children: [
          {
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.requestTest.permission]}
                children={<RequestTestPage />}
              />
            ),
            index: true
          },
          {
            path: paths.laboratory.requestTest.detail(':id'),
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.requestTest.permission]}
                children={<RequestTestDetailPage />}
              />
            )
          },
        ],
      },
      {
        path: paths.laboratory.requestResult.root,
        children: [
          {
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.requestResult.permission]}
                children={<RequestTestPage />}
              />
            ),
            index: true
          },
          {
            path: paths.laboratory.requestResult.detail(':id'),
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.requestResult.permission]}
                children={<RequestResultPage />}
              />
            )
          },
        ],
      },
      {
        path: paths.laboratory.testValidation.root,
        children: [
          {
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.testValidation.permission]}
                children={<TestValiationPage />}
              />
            ),
            index: true
          },
          {
            path: paths.laboratory.testValidation.detail(':id'),
            element: (
              <RoleBasedGuard
                hasContent
                roles={[...paths.laboratory.testValidation.permission]}
                children={<TestValidationDetailPage />}
              />
            )
          },
        ],
      },
      {
        path: paths.laboratory.machineTest.root,
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.laboratory.machineTest.permission]}
            children={<MachineTestPage />}
          />
        )
      },
      {
        path: paths.laboratory.machineMapper.root,
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.laboratory.machineMapper.permission]}
            children={<MachineMapperPage />}
          />
        )
      },
      {
        path: paths.laboratory.otherDistributeInvoice.root,
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.laboratory.otherDistributeInvoice.permission]}
            children={<OtherDistributeIndexPage />}
          />
        ),
      },
      {
        path: paths.laboratory.otherDistributeInvoice.detail(':id'),
        element: <OtherDispensaryDetailPage />,
      },
      {
        path: paths.laboratory.stockAdjustment.root,
        children: [
          { element: <StockAdjustmentPage />, index: true },
          {
            path: paths.laboratory.stockAdjustment.detail(':id'),
            element: <StockAdjustmentDetailPage />,
          },
        ],
      },
    ],
  },
];
