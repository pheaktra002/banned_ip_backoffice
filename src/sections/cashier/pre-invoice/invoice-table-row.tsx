import Link from '@mui/material/Link';
import { Tooltip } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';

import { fCurrency } from 'src/utils/format-number';
import { fromDatabase } from 'src/utils/format-time';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

import { InvoiceStatus, TPreInvoiceList } from 'src/types/pre-invoice';

// ----------------------------------------------------------------------

type Props = {
  row: TPreInvoiceList;
  onViewRow: VoidFunction;
  onHover: VoidFunction;
};

export default function InvoiceTableRow({
  row,
  onViewRow,
  onHover
}: Props) {
  const { totalItems, invoiceStatus, patientName, patientCode, totalAmount, transactDate } = row;
  const status = invoiceStatus ? invoiceStatus.toUpperCase() : InvoiceStatus.UNPAID;
  return (
    <TableRow hover>
      <TableCell sx={{ display: 'flex', alignItems: 'center' }}>
        <Avatar alt={patientName} sx={{ mr: 2 }}>
          {patientName.charAt(0).toUpperCase()}
        </Avatar>

        <ListItemText
          disableTypography
          primary={
            <Typography variant="body2" noWrap>
              {patientName}
            </Typography>
          }
          secondary={
            <Link
              noWrap
              variant="body2"
              onClick={onViewRow}
              sx={{ color: 'text.disabled', cursor: 'pointer' }}
            >
              {patientCode}
            </Link>
          }
        />
      </TableCell>

      <TableCell>{fromDatabase(transactDate)}</TableCell>
      <TableCell>{fCurrency(totalAmount)}</TableCell>
      <TableCell align="center">{totalItems}</TableCell>

      <TableCell>
        <Label
          variant="soft"
          color={
            (status === InvoiceStatus.PAID && 'success') ||
            (status === InvoiceStatus.UNPAID && 'warning') ||
            (status === InvoiceStatus.PARTIAL && 'error') ||
            'default'
          }
        >
          {status}
        </Label>
      </TableCell>

      <TableCell align="center" sx={{ px: 1 }}>
        <Tooltip title="Create Invoice" arrow placement="top">
          <IconButton
            size="small"
            onClick={() => onViewRow()}
            onMouseOver={() => onHover()}
          >
            <Iconify icon="mdi:invoice-text-plus" />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
}
