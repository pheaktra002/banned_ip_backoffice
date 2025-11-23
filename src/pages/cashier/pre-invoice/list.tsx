import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import { PreInvoiceListView } from 'src/sections/cashier/pre-invoice/view';


// ----------------------------------------------------------------------

export default function InvoiceListPage() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Pre-invoice List</title>
      </Helmet>

      <PreInvoiceListView />
    </>
  );
}
