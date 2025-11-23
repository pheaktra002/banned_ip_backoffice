import { Box } from '@mui/system';
import { Tab } from '@mui/material';
import { TabList, TabPanel, TabContext } from '@mui/lab';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import PatientRequestTest from './patient-request-test';
import PatientTestHistory from './patient-test-history';

const PatientTestIndex = () => {
  // Get the global treatment context
  const { state, dispatch } = useTreatment();
  const patientId = state.data.patient?.id;

  const tabsObj = [
    {
      value: <PatientRequestTest />,
      label: 'Request Test',
    },
    {
      value: <PatientTestHistory patientId={patientId} />,
      label: 'Patient Test History',
    },
  ];

  // Handle tab change by updating global state
  const handleChange = (_: React.SyntheticEvent, newValue: string) => {
    dispatch({ type: 'CHANGE_LAB_TAB', payload: newValue });
  };

  return (
    <Box sx={{ width: '100%', typography: 'body1', pb: 0 }}>
      <TabContext value={state.labTab}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="diagnosis and prescription">
            {tabsObj.map((row, key) => (
              <Tab key={key} label={row.label} value={`t${key}`} />
            ))}
          </TabList>
        </Box>
        {tabsObj.map((row, key) => (
          <TabPanel key={key} sx={{ px: 0, pb: 0 }} value={`t${key}`}>
            {row.value}
          </TabPanel>
        ))}
      </TabContext>
    </Box>
  );
};

export default PatientTestIndex;
