import { Helmet } from "react-helmet-async";

import { TAB_NAME } from "src/config-global";

import { OverviewAppView } from "src/sections/dashboard-welcome";

export default function OverviewAppPage() {
    return (

        <>
            <Helmet>
                <title>{TAB_NAME}: App</title>
            </Helmet>

            <OverviewAppView />
        </>

    )
}
