import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import HospitalIndex from "../../sections/setup/hospital/hospital-index";


// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Setup-Hospital</title>
      </Helmet>

      <HospitalIndex />
    </>
  );
}
