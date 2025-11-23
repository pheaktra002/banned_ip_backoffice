import { Stack } from '@mui/system';
import { ListItem, ListItemIcon, ListItemText } from '@mui/material';

interface InfoItemProps {
  title: React.ReactNode;
  value: any;
}

export const InfoItem = ({ title, value }: InfoItemProps) => (
  <ListItem disablePadding>
    <Stack direction='row'>
      <ListItemIcon>{title || ''}</ListItemIcon>
      <ListItemText primary={value} />
    </Stack>
  </ListItem>
);
