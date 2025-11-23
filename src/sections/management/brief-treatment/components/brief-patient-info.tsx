import { alpha, useTheme } from '@mui/material/styles';
import { Card, Stack, Divider, Typography, CardContent } from '@mui/material';

import { fDate } from 'src/utils/format-time';

import { useTreatment } from 'src/auth/context/management/treatment-context';

export default function BriefPatientInfo() {
  const theme = useTheme();
  const { state } = useTreatment();

  const { data } = state;
  const { patient, visit } = data;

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
          Patient Info
        </Typography>

        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Name:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.nameEn || visit?.patientName || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Gender:
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: 500 }}
            >
              {patient?.gender || visit?.gender || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Date of birth:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {fDate(patient?.dob) || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Age:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {visit?.age || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Code:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.patientCode || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Student Id:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.studentId || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Staff Id:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.staffId || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Phone:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.phone1 || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Nationality:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.nationality || 'N/A'}
            </Typography>
          </Stack>
          <Divider />

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Occupation:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {patient?.occupation || 'N/A'}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
