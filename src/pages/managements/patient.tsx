import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import PatientList from "../../sections/management/patient/patient-index";


// ----------------------------------------------------------------------

export default function VitalSignPage() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Patient</title>
      </Helmet>

      <PatientList />
    </>
  );
}
