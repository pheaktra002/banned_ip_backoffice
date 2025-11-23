import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import TreatmentIndex from '../../sections/management/treatment/treatment-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Treatment</title>
      </Helmet>

      <TreatmentIndex />
    </>
  );
}
