import { useNavigate } from 'react-router-dom';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Tooltip, DialogContent, DialogActions, DialogContentText } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { fDateTime } from 'src/utils/format-time';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';

// ----------------------------------------------------------------------
type Props = {
  backLink: string;
  handleMoreActions: any;
};

export default function TreatmentDetailsToolbar({
  backLink,
  handleMoreActions,
}: Props) {
  const confirmDialog = useBoolean(false);
  const navigate = useNavigate();

  const handleConfirmTreated = () => {
    handleMoreActions('TREATED');
    confirmDialog.onFalse();

    navigate(backLink);
  };

  const { state } = useTreatment();
  const createdAt = state?.data?.visit?.createdAt;
  const label = state?.data?.patient?.nameEn;
  const isTreated = state?.data?.visit?.isTreated;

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
              <Typography variant="h4"> Treatment Detail: {label} </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.disabled' }}>
              {fDateTime(createdAt)}
            </Typography>
          </Stack>
        </Stack>
        {!isTreated && (
          <Stack
            flexGrow={1}
            spacing={1.5}
            direction="row"
            alignItems="center"
            justifyContent="flex-end"
          >
            <Button
              color="primary"
              variant="contained"
              startIcon={<Iconify icon="material-symbols:add" />}
              onClick={confirmDialog.onTrue}
            >
              Mark Treated
            </Button>
          </Stack>
        )}
      </Stack>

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
          <Button onClick={handleConfirmTreated} color="primary" variant="contained" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </MyModal>
    </>
  );
}
