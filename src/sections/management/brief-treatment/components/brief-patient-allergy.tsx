import { Box, alpha, Stack } from '@mui/system';
import { useTheme } from '@mui/material/styles';
import { Card, Divider, Typography, CardContent } from '@mui/material';

import { useTreatment } from 'src/auth/context/management/treatment-context';

export default function BriefPatientAllergy() {
  const theme = useTheme();
  const { state } = useTreatment();

  const { data } = state;
  const { patient } = data;

  const filteredAllergies = patient?.allergies?.filter((a: any) =>
    typeof a === 'string' && a.trim() !== ''
  );

  const hasAllergies = filteredAllergies && filteredAllergies.length > 0;

  return (
    <Card
      sx={{
        boxShadow: theme.customShadows.z4,
        bgcolor: alpha(theme.palette.warning.lighter, 0.2),
        mb: 3,
      }}
    >
      <CardContent>
        <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.warning.darker }}>
          Patient Allergies
        </Typography>

        <Box>
          {hasAllergies ? (
            <Stack spacing={1}>
              {filteredAllergies.map((allergy: string, index: number) => (
                <Box key={index}>
                  <Typography variant="body2">{allergy}</Typography>
                  {index < filteredAllergies.length - 1 && <Divider />}
                </Box>
              ))}
            </Stack>
          ) : (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Patient has no known allergies.
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
