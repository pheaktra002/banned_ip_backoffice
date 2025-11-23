import { Helmet } from "react-helmet-async";
import { useParams, useLocation } from "react-router-dom";

import { TAB_NAME } from "src/config-global";

import { TVisitListTable } from "src/sections/management/visits/types";
import { VitalSignDetailsToolbar } from "src/sections/management/visits/vital-sign/view";

// ----------------------------------------------------------------------

export default function VitalListPage() {
    const { id } = useParams(); // Get 'id' from the URL
    const location = useLocation(); // Get state from navigation
    const visitId = location.state as TVisitListTable | undefined; // Ensure correct type

    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: vital details</title>
            </Helmet>

            <VitalSignDetailsToolbar patientId={`${id}`} visitId={`${visitId}`} />
        </>
    );
}
