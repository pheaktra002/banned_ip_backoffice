import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import MachineTestIndex from 'src/sections/laboratory/machine-test/machine-test-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Machine Test</title>
      </Helmet>

      <MachineTestIndex />
    </>
  );
}
