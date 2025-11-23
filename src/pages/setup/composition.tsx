import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import CompositionIndex from 'src/sections/setup/composition/composition-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Setup-Composition</title>
      </Helmet>

      <CompositionIndex />
    </>
  );
}
