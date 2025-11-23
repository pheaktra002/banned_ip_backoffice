import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import TestValidationIndex from 'src/sections/laboratory/test-validation/test-validation-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Test Validation</title>
      </Helmet>

      <TestValidationIndex />
    </>
  );
}
