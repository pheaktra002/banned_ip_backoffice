import {
  Box,
  Table,
  Paper,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  Typography,
  TableContainer,
} from '@mui/material';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { useGetSWR } from 'src/api/treatment';

import Label from 'src/components/label';

export default function QuantityReceiveHistory({ medicineId }: { medicineId: number | string }) {
  const { data } = useGetSWR(endpoints.listStock.detail.findByMedicineId(medicineId));
  const historyData = data?.data;

  if (!historyData || historyData.length === 0) {
    return (
      <Box sx={{ py: 3, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          No stock in history
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} elevation={2} sx={{ p: 2, mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Campus</TableCell>
            <TableCell>Purchase Quantity</TableCell>
            <TableCell>Stock In Hand</TableCell>
            <TableCell>Expired Date</TableCell>
            <TableCell>Supplier</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {historyData.map((item: any) => {
            const isInactive = !item.isActive;
            return (
              <TableRow
                key={item.id?.source || item.id}
                hover
                sx={isInactive ? { bgcolor: 'error.lighter' } : {}}
              >
                <TableCell>{fromDatabase(item.createdAt)}</TableCell>
                <TableCell>{item.campus}</TableCell>
                <TableCell>{item.purchaseQuantity?.parsedValue || item.purchaseQuantity}</TableCell>
                <TableCell>{item.stockInHand?.parsedValue || item.stockInHand}</TableCell>
                <TableCell>{item.expiredDate ? fromDatabase(item.expiredDate) : '-'}</TableCell>
                <TableCell>{item.supplier || '-'}</TableCell>
                <TableCell>
                  <Label variant="soft" color={isInactive ? 'error' : 'success'} fontWeight="bold">
                    {isInactive ? 'Inactive' : 'Active'}
                  </Label>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
