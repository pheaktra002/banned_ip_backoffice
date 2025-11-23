import { useLocation } from 'react-router';
import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import { PreInvoiceNewView } from 'src/sections/cashier/pre-invoice/view';

import { TPreInvoiceList } from 'src/types/pre-invoice';


// ----------------------------------------------------------------------

export default function PreInvoiceNewPage() {

  const { state }: { state: TPreInvoiceList } = useLocation();

  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Invoice Edit</title>
      </Helmet>

      <PreInvoiceNewView currentData={state} />
    </>
  );
}
