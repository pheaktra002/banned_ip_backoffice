import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ItemPriceListIndex from 'src/sections/setup/membership/item-price-list/item-price-list-index';


// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Setup: Item Price List</title>
            </Helmet>

            <ItemPriceListIndex />
        </>
    );
}
