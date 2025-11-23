import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import BriefTreatmentIndex from '../../sections/management/brief-treatment/brief-treatment-index';

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Brief Treatment</title>
            </Helmet>

            <BriefTreatmentIndex />
        </>
    );
}
