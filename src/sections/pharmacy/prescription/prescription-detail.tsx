import React from 'react';
import { useParams } from 'react-router';

import { Grid } from '@mui/material';
import { Container } from '@mui/system';

import { paths } from 'src/routes/paths';

import { useTreatment, TreatmentProvider } from 'src/auth/context/management/treatment-context';

import { useSettingsContext } from 'src/components/settings';

import BriefPatientInfo from 'src/sections/management/brief-treatment/components/brief-patient-info';
import BriefVisitInfoCard from 'src/sections/management/brief-treatment/components/brief-visit-info-card';
import BriefPatientAllergy from 'src/sections/management/brief-treatment/components/brief-patient-allergy';

import { usePrescriptionDispense } from './hooks/use-prescription-dispense';
import { PrescriptionDetailTabs } from './components/prescription-detail-tabs';
import PrescriptionDetailsToolbar from './components/prescription-details-toolbar';

// Main container that sets up the context
export default function PrescriptionDetail() {
  const settings = useSettingsContext();
  const params = useParams();
  const { visitId } = params;

  if (!visitId) {
    return <Container>No visit ID provided</Container>;
  }

  return (
    <TreatmentProvider visitId={visitId}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <PrescriptionDetailContent />
      </Container>
    </TreatmentProvider>
  );
}

// Content component that uses the context
function PrescriptionDetailContent() {
  const { state, dispatch, refreshData } = useTreatment();
  const { data: resData, activeTab } = state;
  const { markAsDispensed } = usePrescriptionDispense(refreshData);

  // Handle tab change
  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    dispatch({ type: 'CHANGE_TAB', payload: newValue });
  };

  // Handle more actions button
  const handleMoreActions = async (action: string): Promise<void> => {
    switch (action) {
      case 'DISPENSE': {
        const prescriptionId = resData?.prescription?.id;
        if (prescriptionId) {
          await markAsDispensed(prescriptionId);
        }
        break;
      }
      default:
        console.log(`No handler defined for action: ${action}`);
        break;
    }
  };

  return (
    <>
      <PrescriptionDetailsToolbar
        backLink={paths.pharmacy.prescription.root}
        handleMoreActions={handleMoreActions}
      />

      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={3}>
          <BriefPatientInfo />
          <BriefPatientAllergy />
          <BriefVisitInfoCard />
        </Grid>

        <Grid item xs={12} md={9}>
          <PrescriptionDetailTabs activeTab={activeTab} onChange={handleChange} />
        </Grid>
      </Grid>
    </>
  );
}
