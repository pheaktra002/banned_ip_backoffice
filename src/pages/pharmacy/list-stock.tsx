import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ListStockIndex from 'src/sections/pharmacy/list-stock/list-stock-index';

import { ItemType, ItemTypeValue } from 'src/types/item-type';

// ----------------------------------------------------------------------

interface ListstockPageProps {
  stockListType?: ItemTypeValue;
}

export default function Page({ stockListType = ItemType.PHARMACY }: ListstockPageProps) {
  return (
    <>
      <Helmet>
        <title> {TAB_NAME}: List Stocks</title>
      </Helmet>

      <ListStockIndex stockListType={stockListType} />
    </>
  );
}
