import { useParams } from 'react-router-dom';
import { useState, useCallback } from 'react';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import ListTreatmentService from './list-service';
import { IBgColor } from '../../../../../types/bg';
import { endpoints } from '../../../../../utils/axios';
import PatientServiceForm from './patient-service-form';
import { useBoolean } from '../../../../../hooks/use-boolean';
import MyModal from '../../../../../components/customize/my-modal';
import { generalHandleError } from '../../../../../constants/constant-function';

const ConstActionsName = {
  ADD_SERVICE: 'ADD_SERVICE',
};

export default function PatientServiceIndex() {
  // Get the global treatment context
  const { state, refreshData } = useTreatment();
  const params = useParams();
  const visitId = params.visitId?.toString() || '0';

  const { service: patientServiceData, patient } = state.data;

  const snackBar = useBoolean(false);
  const [setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const PageName = 'Service';
  // const [currentData, setCurrentData] = useState<any>(null);
  const [setMessage] = useState<string>('');

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleMoreActions = useCallback(
    (action: string) => {
      if (action) {
        switch (action) {
          case ConstActionsName.ADD_SERVICE:
            openForm.onTrue();
            break;
          default:
            alert('To DO...');
        }
      }
    },
    [openForm]
  );

  return (
    <>
      <ListTreatmentService
        title="Treatment Services"
        handleMoreActions={handleMoreActions}
        tableData={patientServiceData}
      />

      <MyModal
        hookBoolean={openForm}
        formName={`${patientServiceData ? 'Edit' : 'New'} ${PageName}`}
      >
        <PatientServiceForm
          onClose={() => {
            refreshData();
            openForm.onFalse();
          }}
          formUrl={endpoints.treatment.service}
          onError={(text: string) => handleError(text)}
          currentEvent={{
            patientServiceData,
            visitId,
            patientId: patient?.id ? patient.id : '',
            patientCode: patient?.patientCode ? patient?.patientCode : '',
          }}
        />
      </MyModal>
    </>
  );
}
