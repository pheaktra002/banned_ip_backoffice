import { Button, Typography } from '@mui/material';

import { fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';

import { TPrescriptionDetail } from 'src/types/treatment';

interface StockColumnsConfigProps {
    handleSelectStock: (stock: TPrescriptionDetail) => void;
    visitCampus?: string;
}

export function createStockColumns({ handleSelectStock }: Omit<StockColumnsConfigProps, 'visitCampus'>): DatableColumnType[] {
    return [
        {
            name: 'itemName',
            id: 'mds.item_name',
            label: 'Item Name',
            searchable: true,
            orderable: false,
            Render: ({ row }: { row: any }) => (
                <Typography variant="body1">
                    {row.itemName} {row.strength}
                </Typography>
            ),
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
            name: 'purchaseCost',
            id: 'purchase_cost',
            label: 'Purchase Cost',
            searchable: false,
            orderable: false,
            Render: ({ row }: { row: any }) => parseFloat(row.purchaseCost.toString()),
        },
        {
            name: 'action',
            id: 'action',
            label: 'Action',
            Render: ({ row }: { row: TPrescriptionDetail }) => (
                <Button
                    size="small"
                    color="primary"
                    variant="outlined"
                    startIcon={<Iconify icon="mingcute:add-line" />}
                    sx={{
                        mt: 1,
                    }}
                    onClick={() => {
                        handleSelectStock(row);
                    }}
                >
                    Add
                </Button>
            ),
        },
    ];
}