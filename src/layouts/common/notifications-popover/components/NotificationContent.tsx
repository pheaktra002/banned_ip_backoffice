import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { Typography } from '@mui/material';
import ListItemText from '@mui/material/ListItemText';

import { fToNow } from 'src/utils/format-time';

import { INotification } from 'src/types/notification';

// ----------------------------------------------------------------------

type NotificationContentProps = {
  notification: INotification;
  adjustmentHeader?: any;
};

export default function NotificationContent({ notification, adjustmentHeader }: NotificationContentProps) {
  const renderText = (
    <ListItemText
      disableTypography
      primary={
        <Box sx={{ mb: 0.5 }}>
          <Typography variant="body2">
            <b>{notification.title}</b> {adjustmentHeader?.requestedBy && `- ${adjustmentHeader.requestedBy}`}
          </Typography>
        </Box>
      }
      secondary={
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ typography: 'caption', color: 'text.disabled' }}
        >
          <span>{fToNow(notification.createdAt)}</span>
          <Box
            sx={{
              width: 2,
              height: 2,
              bgcolor: 'currentColor',
              borderRadius: '50%',
            }}
          />
        </Stack>
      }
    />
  );

  const renderContent = notification.message && (
    <Stack alignItems="flex-start">
      <Box
        sx={{
          p: 1.5,
          my: 1.5,
          borderRadius: 1.5,
          color: 'text.secondary',
          bgcolor: 'background.neutral',
          typography: 'body2',
        }}
      >
        {adjustmentHeader?.reason || notification.message}
      </Box>
    </Stack>
  );

  const renderAdditionalData = notification.data && Object.keys(notification.data).length > 0 && (
    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
      {notification.data.patientName && (
        <Chip
          size="small"
          label={`Patient: ${notification.data.patientName}`}
          variant="outlined"
          sx={{ typography: 'caption' }}
        />
      )}
      {notification.data.doctorName && (
        <Chip
          size="small"
          label={`Dr. ${notification.data.doctorName}`}
          variant="outlined"
          sx={{ typography: 'caption' }}
        />
      )}
    </Stack>
  );

  return (
    <Stack sx={{ flexGrow: 1 }}>
      {renderText}
      {renderContent}
      {renderAdditionalData}
    </Stack>
  );
}
