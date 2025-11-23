import { ReactElement } from 'react';

import Stack from '@mui/material/Stack';
import { Tooltip } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { fDateTime } from 'src/utils/format-time';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------
type Props = {
  backLink: string;
  title: string;
  createdAt?: number;
  status: string | ReactElement;
};

export default function DetailsToolbar({
  backLink,
  createdAt,
  title,
  status,
}: Props) {

  return (
    <Stack
      spacing={3}
      direction={{ xs: 'column', md: 'row' }}
      sx={{
        mb: { xs: 3, md: 5 },
      }}
    >
      <Stack spacing={1} direction="row" alignItems="flex-start">
        <Tooltip title="Quick Back" placement="top" arrow>
          <IconButton component={RouterLink} href={backLink}>
            <Iconify icon="eva:arrow-ios-back-fill" />
          </IconButton>
        </Tooltip>
        <Stack spacing={0.5}>
          <Stack spacing={1} direction="row" alignItems="center">
            <Typography variant="h4">{title}</Typography>
            {status}
          </Stack>
          <Typography variant="body2" sx={{ color: 'text.disabled' }}>
            Request Date: {fDateTime(createdAt)}
          </Typography>
        </Stack>
      </Stack>

    </Stack>
  );
};