import { useFormContext } from 'react-hook-form';

import { Box } from '@mui/system';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { fromDatabase } from 'src/utils/format-time';

import Label from 'src/components/label';

import { InvoiceStatus } from 'src/types/invoice';



// ----------------------------------------------------------------------

export default function InvoiceNewEditAddress() {
  const {
    watch,
  } = useFormContext();

  const values = watch();
  const { header } = values;

  return (
    <Stack
      spacing={{ xs: 3, md: 5 }}
      direction={{ xs: 'column', md: 'row' }}
      sx={{ p: 3 }}
    >
      <Stack sx={{ width: 1 }}>
        <Box
          component="img"
          alt="logo"
          src="/logo/clinic_logo.png"
          sx={{
            width: { xs: 100, sm: 128, md: 168 },
            mb: 2,
            flexShrink: 0
          }}
        />

        <Stack direction="row" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="h6" sx={{ color: 'text.disabled', flexGrow: 1 }}>
            Patient Info:
          </Typography>
        </Stack>

        <Stack spacing={1}>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Name
            </Typography>
            <Typography variant='subtitle1'>{header.name}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Membership
            </Typography>
            <Typography variant='body1'>{header.membershipType}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Address
            </Typography>
            <Typography variant='body1'>{header.fullAddress}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Age
            </Typography>
            <Typography variant='body1'>{header.age}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Phone Number
            </Typography>
            <Typography variant='body1'>{header.phoneNumber}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Division
            </Typography>
            <Typography variant='body1'>{header.division}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Typography variant='body2' sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
              Created Date
            </Typography>
            <Typography variant='body1'>{fromDatabase(header.transactDate)}</Typography>
          </Stack>
        </Stack>
      </Stack>

      <Stack spacing={1} alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
        <Label
          variant="soft"
          color={
            (header.status === InvoiceStatus.PAID && 'success') ||
            (header.status === InvoiceStatus.UNPAID && 'warning') ||
            (header.status === InvoiceStatus.PARTIAL && 'error') ||
            'default'
          }
        >
          {header.status}
        </Label>
        <Label variant='soft' color='info'>
          {header.paymentMethod ? header.paymentMethod?.toUpperCase() : ''}
        </Label>
        <Typography variant='h6'>{header.invoiceNumber ? `#${header.invoiceNumber}` : ''}</Typography>
      </Stack>
    </Stack>
  );
}
