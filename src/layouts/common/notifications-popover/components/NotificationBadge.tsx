import Box from '@mui/material/Box';

import { getPriorityColor, NotificationPriority } from 'src/types/notification';

// ----------------------------------------------------------------------

type NotificationBadgeProps = {
  isUnRead: boolean;
  priority: NotificationPriority;
};

export default function NotificationBadge({ isUnRead, priority }: NotificationBadgeProps) {
  if (!isUnRead) return null;

  return (
    <Box
      sx={{
        top: 26,
        width: 8,
        height: 8,
        right: 20,
        borderRadius: '50%',
        bgcolor: getPriorityColor(priority) === 'error' ? 'error.main' : 'info.main',
        position: 'absolute',
      }}
    />
  );
}
