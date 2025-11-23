import { enqueueSnackbar } from 'notistack';

import { Button, DialogContent, DialogActions, DialogContentText } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';

type Props = {
  visitId: string;
  refreshData: () => void;
};

export default function MarkAsTreatedButton({ visitId, refreshData }: Props) {
  const confirmDialog = useBoolean(false);

  const markVisitAsTreated = async () => {
    try {
      const url = endpoints.visit.markTreated(visitId);
      const response = await submitApi(url, null);

      enqueueSnackbar(response.data.message, {
        variant: response.data.success ? 'success' : 'warning',
      });
    } catch (error) {
      enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, { variant: 'error' });
    }

    refreshData();
  };
  return (
    <>
      <Button
        color="primary"
        variant="contained"
        startIcon={<Iconify icon="material-symbols:add" />}
        onClick={confirmDialog.onTrue}
      >
        Mark Treated
      </Button>

      <MyModal width="sm" hookBoolean={confirmDialog} formName="Confirm Mark as Treated">
        <DialogContent>
          <DialogContentText>
            Are you sure you want to mark this treatment as treated? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={confirmDialog.onFalse} color="inherit">
            Cancel
          </Button>
          <Button onClick={markVisitAsTreated} color="primary" variant="contained" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </MyModal>
    </>
  );
}
