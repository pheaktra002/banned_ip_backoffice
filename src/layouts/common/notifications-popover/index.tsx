import { m } from 'framer-motion';
import { useState, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import List from '@mui/material/List';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';
import { useNotifications } from 'src/hooks/use-notifications';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { varHover } from 'src/components/animate';

import NotificationList from "./notification-list";

// ----------------------------------------------------------------------

const TABS = [
  {
    value: 'all',
    label: 'All',
  },
  // {
  //   value: 'unread',
  //   label: 'Unread',
  // },
  // {
  //   value: 'archived',
  //   label: 'Archived',
  // },
];

// ----------------------------------------------------------------------

export default function NotificationsPopover() {
  const drawer = useBoolean();

  const [currentTab, setCurrentTab] = useState('all');

  // Use real-time notifications hook
  const {
    notifications,
    connected,
  } = useNotifications();

  const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
  }, []);


  const renderHead = (
    <Stack direction="row" alignItems="center" sx={{ py: 2, pl: 2.5, pr: 1, minHeight: 68 }}>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Notifications
      </Typography>

      {/* Connection status indicator */}
      <Tooltip title={connected ? 'Real-time connected' : 'Disconnected'}>
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            bgcolor: connected ? 'success.main' : 'error.main',
            mr: 1,
          }}
        />
      </Tooltip>

      {/* {!!unreadCount && (
        <Tooltip title="Mark all as read">
          <IconButton color="primary" onClick={markAllAsRead}>
            <Iconify icon="eva:done-all-fill" />
          </IconButton>
        </Tooltip>
      )}

      {!smUp && (
        <IconButton onClick={drawer.onFalse}>
          <Iconify icon="mingcute:close-line" />
        </IconButton>
      )} */}
    </Stack>
  );

  const renderTabs = (
    <Tabs value={currentTab} onChange={handleChangeTab}>
      {TABS.map((tab) => (
        <Tab
          key={tab.value}
          iconPosition="end"
          value={tab.value}
          label={tab.label}
          icon={
            <Label
              variant={((tab.value === 'all' || tab.value === currentTab) && 'filled') || 'soft'}
              color={
                (tab.value === 'unread' && 'info') ||
                (tab.value === 'archived' && 'success') ||
                'default'
              }
            >
              {notifications.length}
            </Label>
          }
          sx={{
            '&:not(:last-of-type)': {
              mr: 3,
            },
          }}
        />
      ))}
    </Tabs>
  );

  const renderList = (
    <Scrollbar>
      <List disablePadding>
        <NotificationList
          notifications={notifications}
          onClose={drawer.onFalse}
          tabValue={currentTab}
        />
      </List>
    </Scrollbar>
  );

  const renderEmptyState = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: 3,
      }}
    >
      <Iconify
        icon="solar:bell-off-bold-duotone"
        width={64}
        sx={{ color: 'text.disabled', mb: 2 }}
      />
      <Typography variant="h6" color="text.secondary">
        No notifications
      </Typography>
      <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
        {(() => {
          if (currentTab === 'unread') return 'No unread notifications';
          if (currentTab === 'archived') return 'No archived notifications';
          return 'You\'re all caught up!';
        })()}
      </Typography>
    </Box>
  );

  return (
    <>
      <IconButton
        component={m.button}
        whileTap="tap"
        whileHover="hover"
        variants={varHover(1.05)}
        color={drawer.value ? 'primary' : 'default'}
        onClick={drawer.onTrue}
      >
        <Badge badgeContent={notifications.length} color="error">
          <Iconify icon="solar:bell-bing-bold-duotone" width={24} />
        </Badge>
      </IconButton>

      <Drawer
        open={drawer.value}
        onClose={drawer.onFalse}
        anchor="right"
        slotProps={{
          backdrop: { invisible: true },
        }}
        PaperProps={{
          sx: { width: 1, maxWidth: 420 },
        }}
      >
        {renderHead}

        <Divider />

        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ pl: 2.5, pr: 1 }}
        >
          {renderTabs}
        </Stack>

        <Divider />

        {notifications.length > 0 ? renderList : renderEmptyState}

        <Box sx={{ p: 1 }}>
          <Button fullWidth size="large" disabled={!connected}>
            {connected ? 'View All' : 'Reconnecting...'}
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
