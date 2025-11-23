import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import { fCurrency } from 'src/utils/format-number';

// ----------------------------------------------------------------------

interface InvoiceTotalDisplayProps {
  subTotal: number;
  amountDue: number;
}

export default function InvoiceTotalDisplay({ subTotal, amountDue }: InvoiceTotalDisplayProps) {
  return (
    <Stack
      spacing={2}
      alignItems="flex-end"
      sx={{ mt: 3, textAlign: 'right', typography: 'body2' }}
    >
      <Stack direction="row">
        <Box sx={{ color: 'text.secondary' }}>Subtotal</Box>
        <Box sx={{ width: 160, typography: 'subtitle2' }}>{fCurrency(subTotal) || '-'}</Box>
      </Stack>

      <Stack direction="row" sx={{ typography: 'subtitle1', color: 'error.main' }}>
        <Box>AmountDue</Box>
        <Box sx={{ width: 160 }}>{fCurrency(amountDue) || '-'}</Box>
      </Stack>
    </Stack>
  );
}

