import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import StockAdjustmentDetailIndex from 'src/sections/pharmacy/stock-adjustment/detail/stock-adjustment-detail-index';

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Stock Adjustment Detail</title>
            </Helmet>

            <StockAdjustmentDetailIndex />
        </>
    );
}
