import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import OpdIndex from "../../sections/management/opd/opd-index";



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: OPD</title>
      </Helmet>

      <OpdIndex />
    </>
  );
}
