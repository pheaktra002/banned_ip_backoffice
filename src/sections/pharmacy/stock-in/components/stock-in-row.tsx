import { enqueueSnackbar } from 'notistack';

import { MenuItem, TableRow, TableCell, IconButton } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fDate } from 'src/utils/format-time';

import { deleteApi } from 'src/api/api-form';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

import { IDetailStockFields } from '../../list-stock/types';

type RowProps = Pick<
  IDetailStockFields,
  | 'id'
  | 'campus'
  | 'expiredDate'
  | 'itemName'
  | 'purchaseCost'
  | 'purchaseQuantity'
  | 'stockInHand'
  | 'retailCost'
>;

type StockInRowProps = {
  row: RowProps;
  handleRefresh: () => void;
  isAddedStock: boolean;
};

export default function StockInRow({ row, handleRefresh, isAddedStock }: StockInRowProps) {
  const popover = usePopover();
  const deleteForm = useBoolean();

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.listStock.detail.delete}/${row.id}`);
      if (res?.success) {
        enqueueSnackbar(res?.message, {
          variant: res?.success ? 'success' : 'warning',
        });

        handleRefresh();
      } else {
        enqueueSnackbar(`Error: ${res?.message || 'Something went wrong'}`, { variant: 'error' });
      }
    } catch (e) {
      enqueueSnackbar(`Error: ${e.message || 'Something went wrong'}`, { variant: 'error' });
    }
    deleteForm.onFalse();
  };

  return (
    <>
      <TableRow key={row.id}>
        <TableCell>{row.itemName}</TableCell>
        <TableCell>{fDate(row.expiredDate)}</TableCell>
        <TableCell>{row.purchaseQuantity}</TableCell>
        <TableCell>{row.campus}</TableCell>
        <TableCell>{parseFloat(row.purchaseCost.toString())}</TableCell>
        {!isAddedStock && (
          <TableCell align="left" sx={{ pr: 1 }}>
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </TableCell>
        )}
      </TableRow>

      {!isAddedStock && (
        <CustomPopover
          open={popover.open}
          onClose={popover.onClose}
          arrow="right-top"
          sx={{ width: 160 }}
        >
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </CustomPopover>
      )}
    </>
  );
}
