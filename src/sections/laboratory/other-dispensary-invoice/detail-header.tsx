import { enqueueSnackbar } from 'notistack';

import { Stack } from '@mui/system';
import {
  Button,
  Tooltip,
  IconButton,
  Typography,
  DialogContent,
  DialogActions,
  DialogContentText,
} from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import { LoadingScreen } from 'src/components/loading-screen';

import { useOtherDispensaryInvoice } from './provider';

// ----------------------------------------------------------------------
type Props = {
  backLink: string;
  title: string;
};

export default function OtherDispensaryInvoiceDetailHeader({ backLink, title: label }: Props) {
  const { invoiceHeader, isLoading, mutate } = useOtherDispensaryInvoice();
  const confirmDialog = useBoolean(false);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const handleConfirmDispense = async () => {
    if (invoiceHeader?.id == null) return;

    try {
      const url = endpoints.medicine.otherDispensaryInvoice.dispense(invoiceHeader?.id.toString());

      const response = await submitApi(url, null);

      enqueueSnackbar(response.data.message, {
        variant: response.data.success ? 'success' : 'warning',
      });
    } catch (error) {
      enqueueSnackbar(`${error?.message || 'Something went wrong'}`, { variant: 'error' });
    }

    confirmDialog.onFalse();
    mutate();
  };

  return (
    <>
      <Stack
        spacing={3}
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      >
        <Stack spacing={1} direction="row" alignItems="flex-start">
          <Tooltip title="Quick Back" placement="top" arrow>
            <IconButton component={RouterLink} href={backLink}>
              <Iconify icon="eva:arrow-ios-back-fill" />
            </IconButton>
          </Tooltip>
          <Stack spacing={0.5}>
            <Stack spacing={1} direction="row" alignItems="center">
              <Typography variant="h4">{label} </Typography>
            </Stack>
          </Stack>
        </Stack>
        {!invoiceHeader?.isDispensed && (
          <Stack
            flexGrow={1}
            spacing={1.5}
            direction="row"
            alignItems="center"
            justifyContent="flex-end"
          >
            <Button color="error" variant="contained" onClick={confirmDialog.onTrue}>
              Dispense Now
            </Button>
          </Stack>
        )}
      </Stack>

      <MyModal width="sm" hookBoolean={confirmDialog} formName="Confirm Dispensing">
        <DialogContent>
          <DialogContentText>
            Are you sure you want to dispense this now? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={confirmDialog.onFalse} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleConfirmDispense} color="primary" variant="contained" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </MyModal>
    </>
  );
}
