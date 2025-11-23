import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import PatientReminderIndex from '../../sections/management/patient-reminder/patient-reminder-index';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: Patient Visit</title>
      </Helmet>

      <PatientReminderIndex />
    </>
  );
}
