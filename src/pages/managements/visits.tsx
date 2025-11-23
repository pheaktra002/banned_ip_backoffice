import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import VisitList from '../../sections/management/visits/visit-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Visits</title>
      </Helmet>

      <VisitList />
    </>
  );
}
