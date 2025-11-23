import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import StockTransactionIndex from 'src/sections/pharmacy/report/stock-transaction/stock-transaction-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Stock Transaction</title>
      </Helmet>

      <StockTransactionIndex />
    </>
  );
}
