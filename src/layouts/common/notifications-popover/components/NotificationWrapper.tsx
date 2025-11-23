import Box from '@mui/material/Box';

import { INotification } from 'src/types/notification';

import NotificationBadge from './NotificationBadge';
import NotificationContent from './NotificationContent';

// ----------------------------------------------------------------------

type NotificationWrapperProps = {
  notification: INotification;
  adjustmentHeader?: any;
  isClickable: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
};

export default function NotificationWrapper({
  notification,
  adjustmentHeader,
  isClickable,
  onClick,
  children
}: NotificationWrapperProps) {
  const getHoverOpacity = () => {
    if (isClickable) return 1;
    return notification.isUnRead ? 1 : 0.7;
  };

  return (
    <Box
      onClick={isClickable ? onClick : undefined}
      sx={{
        p: 2.5,
        alignItems: 'flex-start',
        borderBottom: (theme) => `dashed 1px ${theme.palette.divider}`,
        opacity: notification.isUnRead ? 1 : 0.7,
        cursor: isClickable ? 'pointer' : 'default',
        '&:hover': {
          opacity: getHoverOpacity(),
          backgroundColor: isClickable ? 'action.hover' : 'transparent',
        },
        position: 'relative',
        display: 'flex',
        width: '100%',
      }}
    >
      <NotificationBadge isUnRead={notification.isUnRead} priority={notification.priority} />

      {/* {renderAvatar} */}

      <NotificationContent notification={notification} adjustmentHeader={adjustmentHeader} />

      {children}
    </Box>
  );
}
