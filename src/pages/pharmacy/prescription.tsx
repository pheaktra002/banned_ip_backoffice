import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import PatientDispensaryIndex from 'src/sections/pharmacy/prescription/prescription-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Patient Dispensary</title>
      </Helmet>

      <PatientDispensaryIndex />
    </>
  );
}
