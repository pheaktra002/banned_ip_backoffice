import { useCallback } from 'react';

import {
  Table,
  Paper,
  Stack,
  Tooltip,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  ListItemText,
  TableContainer,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { fCurrency } from 'src/utils/format-number';
import { fromDatabase } from 'src/utils/format-time';

import Iconify from 'src/components/iconify';
import MyContainer from 'src/components/customize/my-container';
import { EmptyOrLoading } from 'src/components/async-data-table/empty-or-loading';

import { TInvoice } from '../type';

// ==========================================================

type props = {
  currentData: TInvoice[];
  handleRefresh: () => void;
  isLoading: boolean
}

// ==========================================================

export default function HomeCashier({ currentData: invoiceData, isLoading, handleRefresh }: props) {
  const router = useRouter();
  const snackBar = useBoolean(false);
  const PageName = 'Visit Cashier';

  // console.log('Invoice Data:', invoiceData);

  const handleViewInvoice = useCallback(
    (row: TInvoice) => {
      router.push(`${paths.cashier.invoice.details(row.patientCode)}`, row);
    },
    [router]
  );

  return (
    <MyContainer
      title={PageName}
      path={paths.management.management.visitCashier}
      snackBar={snackBar}
    >
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Patient Name</TableCell>
              <TableCell>Patient Code</TableCell>
              <TableCell>Total Items</TableCell>
              <TableCell align="center">Amount Due</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoiceData.length > 0
              ?
              invoiceData.map((row: TInvoice) => (
                <TableRow key={row.patientCode} hover>
                  <TableCell>
                    {row.transactDate ? (
                      <ListItemText
                        primary={fromDatabase(row.transactDate)}
                        primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                        secondaryTypographyProps={{
                          mt: 0.5,
                          component: 'span',
                          typography: 'caption',
                        }}
                      />
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell>{row.patientName}</TableCell>
                  <TableCell>{row.patientCode}</TableCell>
                  <TableCell>{row.totalItems || 0}</TableCell>
                  <TableCell align="center">{fCurrency(row.totalAmountDue)}</TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <Tooltip title="View Invoice" arrow placement="top">
                        <IconButton size="small" onClick={() => handleViewInvoice(row)}>
                          <Iconify icon="hugeicons:view" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
              : <EmptyOrLoading loading={isLoading} />
            }
          </TableBody>
        </Table>
      </TableContainer>
    </MyContainer>
  );
}
