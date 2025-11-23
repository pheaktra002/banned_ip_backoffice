import { useParams } from 'react-router';
import { enqueueSnackbar } from 'notistack';

import { Container } from '@mui/system';
import { Card, Button } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import { useSettingsContext } from 'src/components/settings';

import LaboratoryForm from 'src/sections/laboratory/request-test/form/laboratory-form';

import PatientRequestTestForm from './form/patient-request-test-form';

const PatientRequestTest = () => {
  const { state, refreshData } = useTreatment();
  const settings = useSettingsContext();
  const { visitId } = useParams();

  // Modal states
  const reqestTestFormModal = useBoolean();

  // Extract data from global state
  const requestTestData = {
    ...state?.data?.requestTest,
    visitId,
    patientId: state?.data?.patient?.id,
    patientCode: state?.data?.patient?.patientCode,
    patientName: state?.data?.patient?.nameEn,
  };

  const handleOnDone = () => {
    reqestTestFormModal.onFalse();
    refreshData();
    enqueueSnackbar('Successfully', { variant: 'success' });
  };

  return (
    <>
      {!requestTestData.id ? (
        <Button
          color="inherit"
          variant="contained"
          startIcon={<Iconify icon="material-symbols:add" />}
          onClick={reqestTestFormModal.onTrue}
        >
          Create Test Request
        </Button>
      ) : (
        <LaboratoryForm
          formUrl={endpoints.laboratory.requestDetail.store}
          onClose={reqestTestFormModal.onFalse}
          onDone={() => {
            refreshData();
            reqestTestFormModal.onFalse();
            enqueueSnackbar('Test request saved successfully.', { variant: 'success' });
          }}
          onError={(error: any) => {
            enqueueSnackbar(error || 'Failed to save test request', { variant: 'error' });
          }}
          currentEvent={requestTestData}
        />
      )}

      {/* Medicine Form Modal */}
      <MyModal width="lg" hookBoolean={reqestTestFormModal} formName="Patient Test Request">
        <Container maxWidth={settings.themeStretch ? false : 'lg'}>
          <Card>
            <PatientRequestTestForm
              onClose={reqestTestFormModal.onFalse}
              onDone={handleOnDone}
              currentEvent={requestTestData}
              formUrl={endpoints.laboratory.request.store}
            />
          </Card>
        </Container>
      </MyModal>
    </>
  );
};

export default PatientRequestTest;
