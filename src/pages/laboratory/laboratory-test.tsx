import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import LaboratoryTestIndex from 'src/sections/laboratory/laboratory-test/laboratory-test-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Laboratory Test</title>
      </Helmet>

      <LaboratoryTestIndex />
    </>
  );
}
