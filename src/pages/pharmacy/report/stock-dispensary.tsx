import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import StockDispensaryIndex from 'src/sections/pharmacy/report/stock-dispensary/stock-dispensary-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Stock Dispensary</title>
      </Helmet>

      <StockDispensaryIndex />
    </>
  );
}
