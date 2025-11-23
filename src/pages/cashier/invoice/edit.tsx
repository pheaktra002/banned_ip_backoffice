import { useLocation } from 'react-router';
import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import { InvoiceEditView } from 'src/sections/cashier/invoice/view';

import { TInvoiceList } from 'src/types/invoice';


// ----------------------------------------------------------------------

export default function InvoiceEditPage() {

  const { state }: { state: TInvoiceList } = useLocation();

  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Invoice Edit</title>
      </Helmet>

      <InvoiceEditView currentData={state} />
    </>
  );
}
