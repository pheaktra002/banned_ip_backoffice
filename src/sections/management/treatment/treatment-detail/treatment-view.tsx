import React from 'react';
import { useParams } from 'react-router';

import { Container } from '@mui/system';
import { TabList, TabPanel, TabContext } from '@mui/lab';
import { Box, Tab, Card, Grid, CardContent } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useTreatmentActions } from 'src/hooks/use-treatment-actions';

import { useTreatment, TreatmentProvider } from 'src/auth/context/management/treatment-context';

import { useSettingsContext } from 'src/components/settings';

import SoapIndex from '../../opd/management/soap/soap-index';
import DxRxIndex from '../../opd/management/dx-rx/dx-rx-index';
import TreatmentDetailsToolbar from './treatment-details-toolbar';
import { VisitNavigateCard } from '../components/visit-navigation-card';
import FollowUpIndex from '../../opd/management/follow-up/follow-up-index';
import BriefPatientInfo from '../../brief-treatment/components/brief-patient-info';
import PatientTestIndex from '../../opd/management/patient-test/patient-test-index';
import PatientServiceIndex from '../../opd/management/service/patient-service-index';
import BriefVisitInfoCard from '../../brief-treatment/components/brief-visit-info-card';
import BriefPatientAllergy from '../../brief-treatment/components/brief-patient-allergy';

// Main container that sets up the context
export default function TreatmentDetailView({ visitId }: { visitId: string | undefined }) {
  const settings = useSettingsContext();

  if (!visitId) {
    return <Container>No visit ID provided</Container>;
  }

  return (
    <TreatmentProvider visitId={visitId}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <TreatmentDetailContent />
      </Container>
    </TreatmentProvider>
  );
}

// Content component that uses the context
function TreatmentDetailContent() {
  const { state, dispatch, refreshData } = useTreatment();
  const { activeTab } = state;
  const params = useParams();
  const { handleMoreActions } = useTreatmentActions(params.visitId!, refreshData);

  // Tab configuration
  const tabs = [
    { value: 't0', label: 'S.O.A.P', component: <SoapIndex /> },
    { value: 't1', label: 'Dx & Rx', component: <DxRxIndex /> },
    { value: 't2', label: 'Service', component: <PatientServiceIndex /> },
    { value: 't3', label: 'Follow up', component: <FollowUpIndex /> },
    { value: 't4', label: 'Laboratory Test', component: <PatientTestIndex /> },
  ];

  // Handle tab change
  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    dispatch({ type: 'CHANGE_TAB', payload: newValue });
  };

  return (
    <>
      <TreatmentDetailsToolbar
        backLink={paths.management.treatment}
        handleMoreActions={handleMoreActions}
      />

      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        {/* Left sidebar */}
        <Grid item xs={12} md={3}>
          <BriefPatientInfo />
          <BriefPatientAllergy />
          <BriefVisitInfoCard />
          <VisitNavigateCard />
        </Grid>

        {/* Main content */}
        <Grid item xs={12} md={9}>
          <Card>
            <CardContent>
              <TabContext value={activeTab}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                  <TabList onChange={handleChange} aria-label="treatment management tabs">
                    {tabs.map((tab) => (
                      <Tab key={tab.value} label={tab.label} value={tab.value} />
                    ))}
                  </TabList>
                </Box>

                {tabs.map((tab) => (
                  <TabPanel key={tab.value} value={tab.value} sx={{ px: 0, py: 1 }}>
                    {tab.component}
                  </TabPanel>
                ))}
              </TabContext>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
