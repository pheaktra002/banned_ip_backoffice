import { Button, DialogContent, DialogActions, DialogContentText } from '@mui/material';

import MyModal from './my-modal';
import { ReturnType } from '../../hooks/use-boolean';

interface ConfirmDialogProps {
  open: ReturnType;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  actionButtonLabel?: string;
  actionButtonColor?:
    | 'inherit'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'error'
    | 'info'
    | 'warning';
}

const CusConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  message,
  actionButtonLabel = 'Confirm',
  actionButtonColor = 'primary',
}: ConfirmDialogProps) => (
  <MyModal width="sm" hookBoolean={open} formName={title}>
    <DialogContent>
      <DialogContentText>{message}</DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose} color="inherit">
        Cancel
      </Button>
      <Button onClick={onConfirm} color={actionButtonColor} variant="contained" autoFocus>
        {actionButtonLabel}
      </Button>
    </DialogActions>
  </MyModal>
);

export default CusConfirmDialog;
