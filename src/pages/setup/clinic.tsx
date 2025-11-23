import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ClinicIndex from '../../sections/setup/clinic/clinic-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Setup-Clinic</title>
      </Helmet>

      <ClinicIndex />
    </>
  );
}
