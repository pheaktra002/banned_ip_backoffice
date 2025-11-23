import { alpha, useTheme } from '@mui/material/styles';
import { Card, Stack, Divider, Typography, CardContent } from '@mui/material';

import { fDate } from 'src/utils/format-time';
import { formatAge } from 'src/utils/format-age';

import { TPatient } from 'src/sections/management/patient/types';

export default function ProfileInfo({ patient }: { patient: TPatient }) {
  const theme = useTheme();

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
              {patient?.nameEn || 'N/A'}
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
              {patient?.gender || 'N/A'}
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
              {patient?.dob ? formatAge(patient.dob) : 'N/A'}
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
