import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import PatientVisitIndex from '../../sections/management/dashboard/patient-visit/patient-visit-index';

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Patient Visit</title>
            </Helmet>

            <PatientVisitIndex />
        </>
    );
}
