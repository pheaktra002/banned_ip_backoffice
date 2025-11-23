import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import DoctorList from "../../sections/setup/doctor/doctor-index";



// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME} :Setup-Doctor</title>
      </Helmet>

      <DoctorList />
    </>
  );
}
