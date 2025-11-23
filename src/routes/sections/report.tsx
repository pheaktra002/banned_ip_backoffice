import { lazy } from 'react';

import AuthPage from 'src/components/customize/auth-page';

import { paths } from '../paths';

// ----------------------------------------------------------------------

const IndexPage = lazy(() => import('src/pages/managements/app'));

const ReportStockCardPage = lazy(
  () => import('src/sections/pharmacy/report/stock-card/stock-card-index')
);
const ReportStockSummaryPage = lazy(
  () => import('src/sections/pharmacy/report/stock-summary/stock-summary-index')
);
const ReportStockInPage = lazy(
  () => import('src/sections/pharmacy/report/stock-in/stock-in-index')
);
const ReportStockDispensaryPage = lazy(
  () => import('src/sections/pharmacy/report/stock-dispensary/stock-dispensary-index')
);
const ReportExcelPage = lazy(() => import('src/pages/excel/page'));
// const ReportStockTransactionPage = lazy(
//   () => import('src/sections/pharmacy/report/stock-transaction/stock-transaction-index')
// );

// ----------------------------------------------------------------------

export const reportRoutes = [
  {
    path: paths.report.root,
    element: <AuthPage />,
    children: [
      { element: <IndexPage />, index: true },
      { path: paths.report.stockCard, element: <ReportStockCardPage /> },
      { path: paths.report.stockTransaction, element: <ReportStockSummaryPage /> },
      { path: paths.report.stockIn, element: <ReportStockInPage /> },
      { path: paths.report.stockDispensary, element: <ReportStockDispensaryPage /> },
      { path: paths.report.excel, element: <ReportExcelPage /> },
      // { path: 'stock-transactions', element: <ReportStockTransactionPage /> },
    ],
  },
];
