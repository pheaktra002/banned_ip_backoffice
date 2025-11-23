import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import DivisionIndex from 'src/sections/setup/division/division-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME} :Setup-Division</title>
      </Helmet>

      <DivisionIndex />
    </>
  );
}
