import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import PatientVitalSignIndex from '../../sections/management/dashboard/patient-vital-sign/patient-vital-sign-index';

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Patient Visit</title>
            </Helmet>

            <PatientVitalSignIndex />
        </>
    );
}
