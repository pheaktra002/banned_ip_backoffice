import { Helmet } from "react-helmet-async";

import { TAB_NAME } from "src/config-global";

import SetupWelcomeView from "../../sections/setup-welcome/setup-welcome-view";

export default function OverviewAppPage() {
    return (

        <>
            <Helmet>
                <title>{TAB_NAME}: Setup-Setup</title>
            </Helmet>

            <SetupWelcomeView />
        </>

    )
}
