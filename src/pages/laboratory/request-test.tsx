import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import RequestTestIndex from 'src/sections/laboratory/request-test/request-test-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Request Test</title>
      </Helmet>

      <RequestTestIndex />
    </>
  );
}
