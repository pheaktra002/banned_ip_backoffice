import Box from '@mui/material/Box';
import { Card, Grid } from '@mui/material';
import Typography from '@mui/material/Typography';

import { fromDatabaseWithTime } from 'src/utils/format-time';

import { VisitDTO } from 'src/models/treatment/visit-dto';
import { useTreatment } from 'src/auth/context/management/treatment-context';

export default function BriefTodayVitalSign() {
  const { state } = useTreatment();

  // Extract vital signs data from state
  const patientVitalSignData = state?.data?.vitalSigns || [];
  const visit = state?.data?.visit as VisitDTO;

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Find today's vital signs only
  const todayVitalSign = patientVitalSignData.find((vitalSign: any) => {
    const vitalSignDate = new Date(vitalSign.createdAt).toISOString().split('T')[0];
    return vitalSignDate === today;
  });

  return (
    <Card sx={{ p: 3 }}>
      <Grid container spacing={2}>
        {/* Always show reason for visit */}
        <Grid item xs={12}>
          <Box>
            <Typography variant="body2" color="text.secondary">Reason for Visit</Typography>
            <Typography variant="body1" fontWeight="medium">
              {visit?.reasonForVisit || 'Not specified'}
            </Typography>
          </Box>
        </Grid>

        {/* Only show vital signs if there are vital signs for today */}
        {todayVitalSign ? (
          <>
            {/* Vital Signs Section Header */}
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">Temperature</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.temperature}°C
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">Weight</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.weight} kg
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">Height</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.height} cm
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">BMI</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.bmi}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">BP Left</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.bpLeft}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">BP Right</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.bpRight}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">Pulse</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.pulse}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">RR</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.rr}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">SaO2</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {todayVitalSign.sao2}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box>
                <Typography variant="body2" color="text.secondary">Check At</Typography>
                <Typography variant="body1" fontWeight="medium">
                  {fromDatabaseWithTime(todayVitalSign.createdAt)}
                </Typography>
              </Box>
            </Grid>
          </>
        ) : (
          <Grid item xs={12}>
            <Box sx={{ mt: 2, p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                💡 No vital signs recorded today.
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Card>
  );
} 