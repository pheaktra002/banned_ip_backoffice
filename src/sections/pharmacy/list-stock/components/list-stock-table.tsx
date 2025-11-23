import { Stack } from '@mui/system';
import MenuItem from '@mui/material/MenuItem';
import { Tooltip, IconButton } from '@mui/material';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';
import { propertyType } from 'src/models/data-table/search-prop';

import Iconify from 'src/components/iconify';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { ItemType, isPharmacy, ItemTypeValue } from 'src/types/item-type';

import { IListStockFields } from '../types';

interface ListStockTableProps {
  stockListType: ItemTypeValue;
  refreshPage: boolean;
  onNavigateToDetail: (row: IListStockFields) => void;
  onOpenDelete: (row: IListStockFields) => void;
}

const ListStockTable = ({
  stockListType,
  refreshPage,
  onNavigateToDetail,
  onOpenDelete,
}: ListStockTableProps) => {
  const cols: DatableColumnType[] = [
    {
      name: 'invoiceNumber',
      id: 'invoice_number',
      label: 'Invoice Number',
      searchable: true,
      orderable: true,
    },
    {
      name: 'supplierName',
      id: 'supplier_name',
      label: 'Supplier',
      searchable: true,
      orderable: true,
    },
    {
      name: 'campus',
      id: 'campus',
      label: 'Campus',
      searchable: true,
      orderable: true,
    },
    {
      name: 'inStockDate',
      id: 'in_stock_date',
      label: 'In Stock Date',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => (row.isStockIn ? fromDatabase(row.inStockDate) : ''),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: IListStockFields }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title={row.inStockDate != null ? 'View' : 'Edit'} placement="top" arrow>
            <IconButton onClick={() => onNavigateToDetail(row)}>
              <Iconify icon={row.inStockDate != null ? 'hugeicons:view' : 'solar:pen-bold'} />
            </IconButton>
          </Tooltip>

          {!row.inStockDate && (
            <ActionPopover>
              <MenuItem onClick={() => onOpenDelete(row)}>
                <Iconify sx={{ color: 'error.main' }} icon="solar:trash-bin-trash-bold" />
                Delete
              </MenuItem>
            </ActionPopover>
          )}
        </Stack>
      ),
    },
  ];

  const defaultFilterVals: propertyType[] = [
    {
      propName: 'stock_list_type',
      value: isPharmacy(stockListType) ? ItemType.PHARMACY : ItemType.LABORATORY_MATERIAL,
      type: 'string',
    },
  ];

  return (
    <AsyncDataTable
      dataUrl={`${endpoints.listStock.list}`}
      columns={cols}
      autoIndex
      label=""
      FilterComponent={FilterHeader}
      defaultFilterVals={defaultFilterVals}
      refreshPage={refreshPage}
    />
  );
};

export default ListStockTable;
