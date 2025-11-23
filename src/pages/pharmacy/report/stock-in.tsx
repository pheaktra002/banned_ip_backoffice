import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import StockInIndex from 'src/sections/pharmacy/report/stock-in/stock-in-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Stock In</title>
      </Helmet>

      <StockInIndex />
    </>
  );
}
