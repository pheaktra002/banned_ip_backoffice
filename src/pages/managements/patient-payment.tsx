import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import PatientPaymentIndex from '../../sections/management/dashboard/patient-payment/patient-payment-index';

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Patient Visit</title>
            </Helmet>

            <PatientPaymentIndex />
        </>
    );
}
