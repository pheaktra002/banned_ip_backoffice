import Stack from '@mui/material/Stack';
import { Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { fDateTime } from 'src/utils/format-time';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  backLink: string;
  orderNumber: string;
  createdAt: number;
  handleMoreActions: any;
};

export default function VitalSignDetailsToolbar({
  backLink,
  createdAt,
  orderNumber,
  handleMoreActions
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
            <Typography variant="h4"> Patient Code: #{orderNumber} </Typography>
          </Stack>

          <Typography variant="body2" sx={{ color: 'text.disabled' }}>
            {fDateTime(createdAt)}
          </Typography>
        </Stack>
      </Stack>

      <Stack
        flexGrow={1}
        spacing={1.5}
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
      >
        {/* <Button
          color="inherit"
          variant="outlined"
          startIcon={<Iconify icon="material-symbols-light:person-add-rounded" />}
        >
          Navigation
        </Button> */}


        <Button
          color="inherit"
          variant="contained"
          startIcon={<Iconify icon="material-symbols:add" />}
          onClick={() => handleMoreActions('OPEN_FORM_VITAL_SIGN')}
        >
          New Vital Sign
        </Button>
      </Stack>
    </Stack>
  );
}
