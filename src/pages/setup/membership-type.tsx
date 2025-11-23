import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import MembershipTypeIndex from "../../sections/setup/membership/membership-type/membership-type-index";

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Setup-Membership Type</title>
            </Helmet>

            <MembershipTypeIndex />
        </>
    );
}
