import dayjs from "dayjs";
import { useState } from "react";

import { ListItemText } from "@mui/material";

import { paths } from "src/routes/paths";

import { useBoolean } from "src/hooks/use-boolean";

import { endpoints } from "src/utils/axios";
import { fTime, fromDatabase } from "src/utils/format-time";

import DatableColumnType from "src/models/data-table-column";
import { propertyType } from "src/models/data-table/search-prop";

import MyModal from "src/components/customize/my-modal";
import ActionBtn from "src/components/customize/action-btn";
import MyContainer from "src/components/customize/my-container";
import FilterHeader from "src/components/async-data-table/filter-header";
import AsyncDataTable from "src/components/async-data-table/async-data-table";

import OtherDistributeForm from "./other-distribute-form";

const OtherDistributeIndex = () => {
    const PAGE_NAME = 'Other Distribute';
    const openForm = useBoolean();
    const [refresh, setRefresh] = useState(false);

    const columns: DatableColumnType[] = [
        {
            name: 'itemName', // response name
            id: 'item_name', // table field name
            label: 'Item Name',
        },
        {
            name: 'distributeType',
            label: 'Distribute Type',
        },
        {
            name: 'useFor',
            label: 'Use For',
        },
        {
            name: 'quantity',
            label: 'Quantity',
        },
        {
            name: 'remark',
            label: 'Remark',
        },
        {
            name: 'createdAt',
            id: 'created_at',
            label: 'Date',
            searchable: true,
            orderable: true,
            datatype: 'date',
            Render: ({ row }: { row: any }) => (
                <ListItemText
                    primary={fromDatabase(row.createdAt)}
                    secondary={fTime(row.createdAt)}
                    primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                    secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                    }}
                />
            ),
        },
    ];

    const currentDate = dayjs().format('YYYY-MM-DD');
    const defaultFilterProp: propertyType[] = [
        {
            propName: 'created_at',
            value: currentDate,
            type: 'date',
        },
    ];

    return (
        <>
            <MyContainer
                title={PAGE_NAME}
                path={paths.laboratory.otherDistributeInvoice.root}
                action={
                    <ActionBtn
                        title={`New ${PAGE_NAME}`}
                        onClick={() => {
                            openForm.onTrue();
                        }}
                        sIcon="mingcute:add-line"
                    />
                }
            >
                <AsyncDataTable
                    dataUrl={endpoints.laboratory.otherDistribute.list}
                    columns={columns}
                    FilterComponent={FilterHeader}
                    autoIndex
                    orderByDef="created_at"
                    defaultFilterProp={defaultFilterProp}
                    refreshPage={refresh}
                />
            </MyContainer>

            <MyModal hookBoolean={openForm}>
                <OtherDistributeForm
                    onClose={openForm.onFalse}
                    onDone={() => {
                        openForm.onFalse();
                        setRefresh(!refresh);
                    }}
                />
            </MyModal>
        </>
    )
};

export default OtherDistributeIndex;