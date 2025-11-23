
import Box from "@mui/material/Box";

import { INotification } from "src/types/notification";

import NotificationItem from "./notification-item";

// ----------------------------------------------------------------------

interface NotificationListProps {
  notifications: INotification[];
  tabValue: string;
  onClose: VoidFunction;
}

export default function NotificationList({
  notifications,
  tabValue,
  onClose
}: NotificationListProps) {

  return (
    <Box>
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onClose={onClose}
        />
      ))}
    </Box>
  );
}

// ----------------------------------------------------------------------

