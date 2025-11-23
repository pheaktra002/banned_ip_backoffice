import { endpoints } from "src/utils/axios";

import FilterHeader from "src/components/async-data-table/filter-header";
import AsyncDataTable from "src/components/async-data-table/async-data-table";

import { getItemPriceListCols } from "../item-price-list-cols";

interface ServicePriceListProps {
    openForm: any;
    deleteForm: any;
    setCurrentData: any;
    refreshPage: boolean;
}

const ServicePriceList = ({ openForm, deleteForm, setCurrentData, refreshPage }: ServicePriceListProps) => {
    const defaultFilterVals = [
        {
            propName: "item_category",
            value: "Service",
            type: "string",
        },
    ];
    return (
        <AsyncDataTable
            dataUrl={endpoints.membership.itemPriceList.list}
            columns={getItemPriceListCols(openForm, deleteForm, setCurrentData)}
            autoIndex
            FilterComponent={FilterHeader}
            refreshPage={refreshPage}
              orderByDef="item_name"
            orderDef="asc"
            defaultFilterVals={defaultFilterVals}
        />
    );
};

export default ServicePriceList;
