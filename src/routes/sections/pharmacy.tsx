import { lazy } from 'react';

import { RoleBasedGuard } from 'src/auth/guard';
import MedicinePage from 'src/pages/setup/medicine';
// ----------------------------------------------------------------------

import AuthPage from 'src/components/customize/auth-page';

import { ItemType } from 'src/types/item-type';

import { paths } from '../paths';

const IndexPage = lazy(() => import('src/pages/managements/app'));
const ListStockPage = lazy(() => import('src/pages/pharmacy/list-stock'));
const TransferStockPage = lazy(() => import('src/pages/pharmacy/transfer-stock'));
const DetailTransferStockPage = lazy(
  () => import('src/sections/pharmacy/transfer-stock/transfer-stock-detail')
);
const StockInIndexPage = lazy(() => import('src/sections/pharmacy/stock-in/stock-in-index'));
const PatientDispensaryPage = lazy(
  () => import('src/sections/pharmacy/prescription/prescription-index')
);
const PatientDispensaryDetailPage = lazy(
  () => import('src/sections/pharmacy/prescription/prescription-detail')
);
const OtherDispensaryIndexPage = lazy(
  () => import('src/pages/laboratory/other-dispensary-invoice')
);
const OtherDispensaryDetailPage = lazy(
  () => import('src/sections/laboratory/other-dispensary-invoice/detail')
);
const StockAdjustmentPage = lazy(
  () => import('src/pages/pharmacy/stock/stock-adjustment')
);
const StockAdjustmentDetailPage = lazy(
  () => import('src/sections/pharmacy/stock-adjustment/detail/stock-adjustment-detail-index')
);

// ----------------------------------------------------------------------

export const pharmacyRoutes = [
  {
    path: paths.pharmacy.root,
    element: <AuthPage />,
    children: [
      { element: <IndexPage />, index: true },
      {
        path: paths.pharmacy.listStock.root,
        children: [
          { element: <ListStockPage />, index: true },
          {
            path: paths.pharmacy.listStock.detail(':stockId'),
            element: <StockInIndexPage />,
          },
        ],
      },
      {
        path: paths.pharmacy.prescription.root,
        children: [
          { element: <PatientDispensaryPage />, index: true },
          { path: paths.pharmacy.prescription.detail(':visitId'), element: <PatientDispensaryDetailPage /> },
        ],
      },
      {
        path: paths.pharmacy.medicine.root,
        element: (
          <RoleBasedGuard
            hasContent
            roles={[...paths.pharmacy.medicine.permission]}
            children={<MedicinePage />}
          />
        ),
      },
      {
        path: paths.pharmacy.transferStock.root,
        children: [
          { element: <TransferStockPage />, index: true },
          {
            path: paths.pharmacy.transferStock.detail(':transferListId'),
            element: <DetailTransferStockPage />,
          },
        ],
      },
      {
        path: paths.pharmacy.otherDispensaryInvoice.root,
        children: [
          { element: <OtherDispensaryIndexPage medicineType={ItemType.PHARMACY} />, index: true },
          {
            path: paths.pharmacy.otherDispensaryInvoice.detail(':id'),
            element: <OtherDispensaryDetailPage />,
          },
        ],
      },
      {
        path: paths.pharmacy.stockAdjustment.root,
        children: [
          { element: <StockAdjustmentPage />, index: true },
          {
            path: paths.pharmacy.stockAdjustment.detail(':id'),
            element: <StockAdjustmentDetailPage />,
          },
        ],
      },
    ],
  },
];
