import { useState, useCallback } from 'react';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import { enqueueSnackbar } from 'src/components/snackbar';

import { IBgColor } from '../../../../../../types/bg';
import { endpoints } from '../../../../../../utils/axios';
import { deleteApi } from '../../../../../../api/api-form';
import ListPatientDiagnosis from './list-patient-diagnosis';
import { useBoolean } from '../../../../../../hooks/use-boolean';
import PatientDiagnosisForm from './form/patient-diagnosis-form';
import MyModal from '../../../../../../components/customize/my-modal';
import DeleteModal from '../../../../../../components/customize/delete-modal';
import { generalHandleError } from '../../../../../../constants/constant-function';

const PatientDiagnosisIndex = () => {
  const snackBar = useBoolean(false);
  const [setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Patient Diagnosis';
  const [currentData, setCurrentData] = useState<any>(null);
  const [setMessage] = useState<string>('');

  const { state, refreshData } = useTreatment();

  const patientDiagnosisData = state?.data?.diagnosis;

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.diagnosis.delete}/${currentData.id}`);
      enqueueSnackbar(res.data.message, {
        variant: res.data.success ? 'success' : 'warning',
      });
    } catch (error) {
      enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, { variant: 'error' });
    }
    deleteForm.onFalse();
  };

  const handleMoreActions = useCallback(() => {
    openForm.onTrue();
    setCurrentData(null);
  }, [openForm]);

  return (
    <>
      <ListPatientDiagnosis
        title="Treatment Diagnosis"
        handleMoreActions={handleMoreActions}
        tableData={patientDiagnosisData}
        tableLabels={[
          { id: 'diagnosisName', label: 'Diagnosis Name' },
          { id: 'diagnosisCode', label: 'Diagnosis Code' },
          { id: 'diagnosisGroup', label: 'Diagnosis Group' },
          { id: '', label: 'Actions' },
        ]}
        handleRefresh={refreshData}
      />

      <MyModal
        width="lg"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <PatientDiagnosisForm
          onClose={openForm.onFalse}
          onDone={refreshData}
          formUrl={currentData ? `${endpoints.diagnosis.update}` : endpoints.diagnosis.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default PatientDiagnosisIndex;
