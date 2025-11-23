import { useState } from 'react';

import { Stack } from '@mui/system';
import {
  Button,
  Tooltip,
  IconButton,
  Typography,
  DialogContent,
  DialogActions,
  CircularProgress,
  DialogContentText,
} from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDateTime } from 'src/utils/format-time';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';

// ----------------------------------------------------------------------
type Props = {
  backLink: string;
  handleMoreActions: (action: string) => Promise<void>;
};

export default function PrescriptionDetailsToolbar({
  backLink,
  handleMoreActions,
}: Props) {
  const confirmDialog = useBoolean(false);
  const [isDispensing, setIsDispensing] = useState(false);

  const handleConfirmDispense = async () => {
    setIsDispensing(true);
    try {
      await handleMoreActions('DISPENSE');
      confirmDialog.onFalse();
    } catch (error) {
      // Error is already handled in the hook, just reset loading state
      console.error('Dispense error:', error);
    } finally {
      setIsDispensing(false);
    }
  };

  const { state } = useTreatment();
  const createdAt = state?.data?.visit?.createdAt;
  const label = state?.data?.patient?.nameEn;
  const isDispensed = state?.data?.prescription?.dispensed;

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
              <Typography variant="h4"> Prescription Detail: {label} </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.disabled' }}>
              {fDateTime(createdAt)}
            </Typography>
          </Stack>
        </Stack>
        {!isDispensed && (
          <Stack
            flexGrow={1}
            spacing={1.5}
            direction="row"
            alignItems="center"
            justifyContent="flex-end"
          >
            <Button
              color="error"
              variant="contained"
              onClick={confirmDialog.onTrue}
              disabled={isDispensing}
            >
              Dispense Now
            </Button>
          </Stack>
        )}
      </Stack>

      <MyModal width="sm" hookBoolean={confirmDialog} formName="Confirm Dispensing">
        <DialogContent>
          <DialogContentText>
            Are you sure you want to dispense this prescription now? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={confirmDialog.onFalse} color="inherit" disabled={isDispensing}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDispense}
            color="primary"
            variant="contained"
            autoFocus
            disabled={isDispensing}
            startIcon={isDispensing ? <CircularProgress size={16} /> : null}
          >
            {isDispensing ? 'Dispensing...' : 'Confirm'}
          </Button>
        </DialogActions>
      </MyModal>
    </>
  );
}
