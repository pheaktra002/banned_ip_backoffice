import { useParams } from 'react-router';

import { Box, Stack } from '@mui/system';
import { Grid, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useTreatmentActions } from 'src/hooks/use-treatment-actions';

import { useTreatment, TreatmentProvider } from 'src/auth/context/management/treatment-context';

import PrescriptionSection from 'src/components/prescription/prescription-section';

import BriefDiagnosis from './components/brief-diagnosis';
import BriefVitalSign from './components/brief-vital-sign';
import BriefPatientInfo from './components/brief-patient-info';
import BriefVisitInfoCard from './components/brief-visit-info-card';
import BriefPatientAllergy from './components/brief-patient-allergy';
import BriefTodayVitalSign from './components/brief-today-vital-sign';
import BriefComplaintProgress from './components/brief-complaint-progress';
import { VisitNavigateCard } from '../treatment/components/visit-navigation-card';
import PatientServiceIndex from '../opd/management/service/patient-service-index';
import TreatmentDetailsToolbar from '../treatment/treatment-detail/treatment-details-toolbar';

function BriefTreatmentDetailsContent({ visitId }: { visitId: string }) {
  const { state, refreshData } = useTreatment();
  const { data, loading, error } = state;
  const { handleMoreActions } = useTreatmentActions(visitId, refreshData);

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1">Loading treatment data...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="error">
          Error loading treatment data: {error}
        </Typography>
      </Box>
    );
  }

  if (!data) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="text.secondary">
          No treatment data available
        </Typography>
      </Box>
    );
  }

  return (
    <Stack>
      {/* Patient treatment header */}
      <TreatmentDetailsToolbar
        backLink={paths.management.briefTreatment.root}
        handleMoreActions={handleMoreActions}
      />

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <BriefPatientInfo />
          <BriefPatientAllergy />
          <BriefVisitInfoCard />
          <VisitNavigateCard />
        </Grid>

        <Grid item xs={12} md={9} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Today's Vital Signs */}
          <BriefTodayVitalSign />

          {/* Combined Patient Complaint and Progress Note */}
          <BriefComplaintProgress />

          <BriefDiagnosis />
          <PrescriptionSection visitId={visitId} />
          <PatientServiceIndex />
          <BriefVitalSign />
        </Grid>
      </Grid>
    </Stack>
  );
}

export default function BriefTreatmentDetails() {
  const { visitId } = useParams();

  if (!visitId) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1">No visit ID found</Typography>
      </Box>
    );
  }

  return (
    <TreatmentProvider visitId={visitId}>
      <BriefTreatmentDetailsContent visitId={visitId} />
    </TreatmentProvider>
  );
}
