import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import StockCardIndex from 'src/sections/pharmacy/report/stock-card/stock-card-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Stock Card</title>
      </Helmet>

      <StockCardIndex />
    </>
  );
}
