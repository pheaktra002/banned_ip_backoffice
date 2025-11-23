import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import CategoryPriceListIndex from "../../sections/setup/membership/category-price-list/category-price-list-index";

// ----------------------------------------------------------------------

export default function Page() {
    return (
        <>
            <Helmet>
                <title> {TAB_NAME}: Setup: Category Price List</title>
            </Helmet>

            <CategoryPriceListIndex />
        </>
    );
}
