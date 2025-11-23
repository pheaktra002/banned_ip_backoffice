import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import { Box } from '@mui/system';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useMainValueList, MainValueListItem } from 'src/hooks/use-main-value-list';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { ApiLookUpTypes } from 'src/auth/types';
import { useLookup } from 'src/api/lookup/use-lookup';

import Label from 'src/components/label';
import Required from 'src/components/customize/required';
import { RHFAutocomplete } from 'src/components/hook-form';

import { InvoiceStatus } from 'src/types/invoice';

// ----------------------------------------------------------------------

export default function InvoiceNewEditAddress() {
  const paymentMethodList = useMainValueList(
    'Payment Method',
    { valueKey: 'nameEn', labelKey: 'nameEn' }
  );
  const { data: lookupResponse } = useLookup(endpoints.membership.type.lookup);


  // Cast the response data to array and provide a fallback empty array
  const membershipTypes = useMemo(
    () => Array.isArray(lookupResponse?.data)
      ? (lookupResponse?.data as ApiLookUpTypes[])
      : [],
    [lookupResponse?.data]
  );

  const { watch } = useFormContext();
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
            <Typography variant='subtitle1'>{header.membershipType}</Typography>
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

        {/* <RHFAutocomplete
          name="header.division"
          label={<Required title="Select Division" />}
          sx={{ width: 300, mt: 1 }}
          options={listDivisionOption.map(option => option.name)}
          getOptionLabel={(option) => option}
          isOptionEqualToValue={(option, value) => option === value}
        /> */}

        <RHFAutocomplete
          name="header.paymentMethod"
          label={<Required title="Payment Method" />}
          sx={{ width: 300, mt: 1 }}
          options={paymentMethodList.map((option: MainValueListItem) => option.value)}
          getOptionLabel={(option) => option as string}
          isOptionEqualToValue={(option, value) => option === value}
        />

        <RHFAutocomplete
          name="header.membershipType"
          label={<Required title="Membership Type" />}
          sx={{ width: 300, mt: 1 }}
          options={membershipTypes.map((option: ApiLookUpTypes) => option.name)}
          getOptionLabel={(option) => option as string}
          isOptionEqualToValue={(option, value) => option === value}
        />
      </Stack>
    </Stack>
  );
}
