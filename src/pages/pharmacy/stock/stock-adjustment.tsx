import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import StockAdjustmentIndex from 'src/sections/pharmacy/stock-adjustment/stock-adjustment-index';

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Stock Adjustment</title>
            </Helmet>

            <StockAdjustmentIndex />
        </>
    );
}
