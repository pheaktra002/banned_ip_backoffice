import {
  Chip,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  ListItemText,
} from '@mui/material';

import { fCurrency } from 'src/utils/format-number';
import { fTime, fromDatabase } from 'src/utils/format-time';

import { PatientPayment } from '../types/patient-payment.types';

interface PatientPaymentTableProps {
  data: PatientPayment[];
}

// Helper function to get payment status color
const getPaymentStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'paid':
      return 'success';
    case 'pending':
      return 'warning';
    case 'overdue':
      return 'error';
    case 'partial':
      return 'info';
    default:
      return 'default';
  }
};

// Component to handle individual row rendering
const PatientPaymentRow = ({ payment, index }: { payment: PatientPayment; index: number }) => {
  // Calculate derived values
  const paidAmount = payment.total_amount_paid || 0;
  const totalAmount = payment.total_amount || 0;
  const balanceAmount = payment.total_amount_due || 0;
  const discountAmount = payment.discount_amount || 0;

  // Determine payment status
  let paymentStatus = payment.invoice_status || 'PENDING';
  if (!payment.invoice_status) {
    if (balanceAmount === 0) {
      paymentStatus = 'PAID';
    } else if (balanceAmount < totalAmount) {
      paymentStatus = 'PARTIAL';
    }
  }

  return (
    <TableRow
      key={payment.invoice_number || index}
      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
    >
      <TableCell component="th" scope="row">
        {index + 1}
      </TableCell>
      <TableCell component="th" scope="row">
        {payment.invoice_number || '-'}
      </TableCell>
      <TableCell component="th" scope="row">
        <ListItemText
          primary={payment.patient_name}
          secondary={payment.patient_code}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      </TableCell>
      <TableCell>
        <ListItemText
          primary={fromDatabase(payment.invoice_date)}
          secondary={fTime(payment.invoice_date)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      </TableCell>
      <TableCell align="right">
        <Typography variant="body2" fontWeight="medium">
          {fCurrency(totalAmount)}
        </Typography>
      </TableCell>
      <TableCell align="right">
        <Typography variant="body2" color="success.main">
          {fCurrency(paidAmount)}
        </Typography>
      </TableCell>
      <TableCell align="right">
        <Typography variant="body2" color="error.main">
          {fCurrency(discountAmount)}
        </Typography>
      </TableCell>
      <TableCell align="right">
        <Typography
          variant="body2"
          color={balanceAmount > 0 ? 'error.main' : 'text.secondary'}
          fontWeight={balanceAmount > 0 ? 'medium' : 'normal'}
        >
          {fCurrency(balanceAmount)}
        </Typography>
      </TableCell>
      <TableCell align="center">
        <Chip
          label={<span style={{ fontWeight: 'bold' }}>{paymentStatus}</span>}
          color={getPaymentStatusColor(paymentStatus)}
          size="small"
          variant="soft"
          sx={{ pointerEvents: 'none' }}
        />
      </TableCell>
      <TableCell>{payment.payment_method || '-'}</TableCell>
      <TableCell>{payment.campus || '-'}</TableCell>
    </TableRow>
  );
};

const PatientPaymentTable = ({ data }: PatientPaymentTableProps) => (
  <Table aria-label="patient payments table">
    <TableHead>
      <TableRow sx={{ backgroundColor: 'grey.50' }}>
        <TableCell>No</TableCell>
        <TableCell>Invoice #</TableCell>
        <TableCell>Patient</TableCell>
        <TableCell>Invoice Date</TableCell>
        <TableCell align="right">Total Amount</TableCell>
        <TableCell align="right">Paid Amount</TableCell>
        <TableCell align="right">Discount Amount</TableCell>
        <TableCell align="right">Due Amount</TableCell>
        <TableCell align="center">Status</TableCell>
        <TableCell>Payment Method</TableCell>
        <TableCell>Clinic</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {data.map((payment, index) => (
        <PatientPaymentRow key={payment.invoice_number || index} payment={payment} index={index} />
      ))}
    </TableBody>
  </Table>
);

export default PatientPaymentTable;
