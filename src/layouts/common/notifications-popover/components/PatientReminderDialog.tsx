import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import { Typography } from '@mui/material';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { fToNow } from 'src/utils/format-time';

import { INotification, getPriorityColor } from 'src/types/notification';

// ----------------------------------------------------------------------

type PatientReminderDialogProps = {
  notification: INotification;
  open: boolean;
  onClose: () => void;
};

export default function PatientReminderDialog({ notification, open, onClose }: PatientReminderDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6">{notification.title}</Typography>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Message
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, whiteSpace: 'pre-wrap' }}>
              {notification.message}
            </Typography>
          </Box>

          {notification.priority && (
            <Box>
              <Typography variant="caption" color="text.secondary">
                Priority
              </Typography>
              <Chip
                label={notification.priority}
                color={getPriorityColor(notification.priority) as any}
                size="small"
                sx={{ mt: 0.5 }}
              />
            </Box>
          )}

          <Box>
            <Typography variant="caption" color="text.secondary">
              Created At
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              {fToNow(notification.createdAt)}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
