import { useState } from 'react';

import {
  Dialog,
  Button,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

const UnvalidateDialog = ({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => Promise<void>;
}) => {
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!reason.trim()) return;

    setSubmitting(true);
    try {
      await onSubmit(reason);
      handleClose();
    } catch (error) {
      console.error('Error submitting unvalidate reason:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setReason('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Mark as Unvalidated</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ mb: 3 }}>
          Please provide a reason for marking this request as unvalidated:
        </Typography>
        <TextField
          fullWidth
          multiline
          name="reason"
          rows={4}
          label="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          variant="outlined"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="error"
          disabled={!reason.trim() || submitting}
        >
          {submitting ? 'Processing...' : 'Confirm Unvalidate'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UnvalidateDialog;
