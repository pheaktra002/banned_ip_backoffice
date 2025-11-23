import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import { InvoiceListView } from 'src/sections/cashier/invoice/view';


// ----------------------------------------------------------------------

export default function InvoiceListPage() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Invoice List</title>
      </Helmet>

      <InvoiceListView />
    </>
  );
}
