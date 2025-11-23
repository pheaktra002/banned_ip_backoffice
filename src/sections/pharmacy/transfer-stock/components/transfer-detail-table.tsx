import { enqueueSnackbar } from 'notistack';

import {
  Table,
  Paper,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  IconButton,
  ListItemText,
  TableContainer
} from '@mui/material';

import { endpoints } from 'src/utils/axios';
import { fDate, fTime } from 'src/utils/format-time';

import { deleteApi } from 'src/api/api-form';

import Iconify from 'src/components/iconify';

import { TransferDetailItem } from '../types';
import { useTransferStockDetail } from '../hooks/use-transfer-stock-detail';

type TransferDetailTableProps = {
  transferListId: string;
}

const TransferDetailTable = ({ transferListId: transferMainId }: TransferDetailTableProps) => {
  const { transferMainData, transferDetailData, mutateTransferDetail } = useTransferStockDetail({ transferListId: transferMainId })
  const isTransfered = transferMainData?.isTransfered;
  const detailStockList: TransferDetailItem[] = transferDetailData || [];

  const handleDelete = async (id: string) => {
    const url = endpoints.transferStock.detail.delete(id);

    const response = await deleteApi(url);

    if (response?.success) {
      enqueueSnackbar(response.message, { variant: 'success' });
    } else {
      enqueueSnackbar(response.message, { variant: 'error' });
    }

    mutateTransferDetail();
  }

  return (
    <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
      <Table sx={{ minWidth: 650 }} aria-label="transfer detail table">
        <TableHead>
          <TableRow sx={{ backgroundColor: 'grey.50' }}>
            <TableCell sx={{ fontWeight: 'bold' }}>No.</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Item Name</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Strength</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Form</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }} >Quantity</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }} >Created At</TableCell>
            {!isTransfered && <TableCell sx={{ fontWeight: 'bold' }} >Action</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {detailStockList.length > 0 ? (
            detailStockList.map((item, index) => (
              <TableRow
                key={item.id}
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                  '&:hover': { backgroundColor: 'grey.50' }
                }}
              >
                <TableCell component="th" scope="row">
                  <Typography variant="body2">
                    {index + 1}
                  </Typography>
                </TableCell>
                <TableCell component="th" scope="row">
                  <Typography variant="body2">
                    {item.itemName}
                  </Typography>
                </TableCell>
                <TableCell component="th" scope="row">
                  <Typography variant="body2">
                    {item.strength}
                  </Typography>
                </TableCell>
                <TableCell component="th" scope="row">
                  <Typography variant="body2">
                    {item.medicineForm}
                  </Typography>
                </TableCell>
                <TableCell >
                  <Typography variant="body2">
                    {item.quantity}
                  </Typography>
                </TableCell>
                <TableCell>
                  <ListItemText
                    primary={fDate(item.createdAt)}
                    secondary={fTime(item.createdAt)}
                  />
                </TableCell>
                {!isTransfered && (
                  <TableCell>
                    <IconButton onClick={() => handleDelete(item.id)}>
                      <Iconify color='error.main' icon="solar:trash-bin-trash-bold" />
                    </IconButton>
                  </TableCell>)}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} align="center">
                <Typography variant="body2" color="text.secondary" sx={{ py: 3 }}>
                  No transfer details found
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransferDetailTable;

