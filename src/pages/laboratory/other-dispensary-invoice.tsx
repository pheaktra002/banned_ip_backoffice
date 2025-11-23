import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import OtherDispensaryInvoiceIndex from 'src/sections/laboratory/other-dispensary-invoice';

import { ItemTypeValue } from 'src/types/item-type';

// ----------------------------------------------------------------------

export default function Page({ medicineType }: { medicineType: ItemTypeValue }) {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Other Dispensary</title>
      </Helmet>

      <OtherDispensaryInvoiceIndex medicineType={medicineType} />
    </>
  );
}
