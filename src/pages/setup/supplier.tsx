import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import SupplierIndex from 'src/sections/setup/supplier/supplier-index';

const Supplier = () => (
  <>
    <Helmet>
      <title>{TAB_NAME}: Setup-Setup</title>
    </Helmet>

    <SupplierIndex />
  </>
);

export default Supplier;
