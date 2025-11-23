import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import TransferStockIndex from 'src/sections/pharmacy/transfer-stock/transfer-stock-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: List Stocks</title>
      </Helmet>

      <TransferStockIndex />
    </>
  );
}
