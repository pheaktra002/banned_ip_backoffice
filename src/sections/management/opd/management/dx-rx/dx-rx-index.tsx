import React from 'react';

import { Tab } from '@mui/material';
import Box from '@mui/material/Box';
import { TabList, TabPanel, TabContext } from '@mui/lab';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import PatientVitalSignIndex from './vital-sign/patient-vital-sign-index';
import PatientMedicineIndex from './patient-medicine/patient-medicine-index';
import PatientDiagnosisIndex from './patient-diagnosis/patient-diagnosis-index';

export default function DxRxIndex() {
  // Get the global treatment context
  const { state, dispatch } = useTreatment();

  // Get the dx-rx-specific tab state from the global state or initialize it
  const dxRxTabValue = state.dxRxTab || 't0';

  const tabsObj = [
    {
      value: <PatientDiagnosisIndex />,
      label: 'Diagnosis',
    },
    {
      value: <PatientMedicineIndex />,
      label: 'Medicine',
    },
    {
      value: <PatientVitalSignIndex />,
      label: 'Vital Signs',
    },
  ];

  // Handle tab change by updating global state
  const handleChange = (_: React.SyntheticEvent, newValue: string) => {
    dispatch({ type: 'CHANGE_DXRX_TAB', payload: newValue });
  };

  return (
    <Box sx={{ width: '100%', typography: 'body1', pb: 0 }}>
      <TabContext value={dxRxTabValue}>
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
}
