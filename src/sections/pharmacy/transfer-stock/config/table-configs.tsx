import { Button } from '@mui/material';

import { fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';
import { propertyType } from 'src/models/data-table/search-prop';

import Iconify from 'src/components/iconify';

import { TransferListData } from '../types';
import { IDetailStockFields } from '../../list-stock/types';

interface CreateStockColumnsProps {
    onSelectStock: (row: IDetailStockFields) => void;
}

export const createStockColumns = ({ onSelectStock }: CreateStockColumnsProps): DatableColumnType[] => [
    {
        name: 'itemName',
        id: 'mds.item_name',
        label: 'Item Name',
        searchable: true,
        orderable: false,
    },
    {
        name: 'itemType',
        id: 'item_type',
        label: 'Item Type',
        searchable: false,
        orderable: false,
    },
    {
        name: 'expiredDate',
        id: 'expired_date',
        label: 'Expired Date',
        searchable: false,
        orderable: false,
        datatype: 'date',
        Render: ({ row }: { row: any }) => fromDatabase(row.expiredDate),
    },
    {
        name: 'stockInHand',
        id: 'stock_in_hand',
        label: 'Stock In Hand',
        searchable: false,
        orderable: false,
    },
    {
        name: 'campus',
        id: 'campus',
        label: 'Campus',
        searchable: false,
        orderable: false,
    },
    {
        name: 'action',
        id: 'action',
        label: 'Action',
        Render: ({ row }: { row: IDetailStockFields }) => (
            <Button
                size="small"
                color="primary"
                variant="outlined"
                startIcon={<Iconify icon="mingcute:add-line" />}
                onClick={() => onSelectStock(row)}
            >
                Add
            </Button>
        ),
    },
];

export const createDefaultStockFilterProp = (transferListData: TransferListData | undefined): propertyType[] => [
    {
        propName: 'mds.campus',
        value: transferListData?.fromCampus || '',
        type: 'string',
    },
    {
        propName: 'mds.item_type',
        value: 'Pharmacy',
        type: 'string',
    },
]; 