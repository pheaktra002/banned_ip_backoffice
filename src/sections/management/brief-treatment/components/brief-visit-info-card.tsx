import { alpha, useTheme } from '@mui/material/styles';
import { Card, Stack, Divider, Typography, CardContent } from '@mui/material';

import { useTreatment } from 'src/auth/context/management/treatment-context';

export default function BriefVisitInfoCard() {
  const theme = useTheme();
  const { state } = useTreatment();

  const { data } = state;
  const { visit } = data;

  return (
    <Card
      sx={{
        mb: 3,
        boxShadow: theme.customShadows.z4,
        bgcolor: alpha(theme.palette.primary.lighter, 0.2),
      }}
    >
      <CardContent>
        <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.primary.darker }}>
          Visit Info
        </Typography>

        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Hospital Name:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {visit?.hospitalName || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Campus Name:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>{visit?.campus || 'N/A'}</Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Clinic Name:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>{visit?.clinicName || 'N/A'}</Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Doctor Name:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>{visit?.doctorName || 'N/A'}</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}