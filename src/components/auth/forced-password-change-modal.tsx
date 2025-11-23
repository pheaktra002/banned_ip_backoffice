import { Alert, Dialog, Typography, DialogTitle, DialogContent } from '@mui/material';

import PasswordChangeForm from 'src/sections/setup/user/form/password-change-form';

interface ForcedPasswordChangeModalProps {
  open: boolean;
  userId?: number;
  username?: string;
  onClose?: () => void;
}

export default function ForcedPasswordChangeModal({
  open,
  userId,
  username,
  onClose
}: ForcedPasswordChangeModalProps) {
  const handlePasswordChangeSuccess = () => {
    console.log('Password changed successfully');
    // Close the modal after successful password change
    onClose?.();
  };

  const handleError = (error: string) => {
    console.error('Password change error:', error);
  };

  return (
    <Dialog
      open={open}
      maxWidth="sm"
      fullWidth
      disableEscapeKeyDown
      onClose={() => { }}
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" component="div">
          Password Change Required
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          For security reasons, you must change your password before continuing.
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Alert severity="warning" sx={{ mb: 3 }}>
          You will be logged out after changing your password and will need to log in again.
        </Alert>

        <PasswordChangeForm
          userId={userId}
          username={username}
          onDone={handlePasswordChangeSuccess}
          onError={handleError}
          onClose={() => { }}
          forceLogoutAfterChange
        />
      </DialogContent>
    </Dialog>
  );
} 