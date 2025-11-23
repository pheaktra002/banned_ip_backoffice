import React from 'react';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import MyContainer from 'src/components/customize/my-container';
import DeleteModal from 'src/components/customize/delete-modal';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import PatientReminderForm from './form/patient-reminder-form';
import { usePatientReminder } from './hooks/use-patient-reminder';
import { PATIENT_REMINDER_CONSTANTS } from './constants/patient-reminder-constants';
import { getPatientReminderColumns } from './components/patient-reminder-table-columns';

const PatientReminderIndex = () => {
  const {
    // State
    refreshPage,
    currentData,
    message,
    snackBarBg,

    // Boolean hooks
    snackBar,
    openForm,
    deleteForm,

    // Handlers
    handleEdit,
    handleDelete,
    handleNewPatientReminder,
    doneSubmit,
    handleDeleteConfirm,
  } = usePatientReminder();

  const columns = getPatientReminderColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  return (
    <>
      <MyContainer
        title={PATIENT_REMINDER_CONSTANTS.PAGE_NAME}
        path={paths.management.patientReminder.root}
        action={
          <ActionBtn
            title={`New ${PATIENT_REMINDER_CONSTANTS.PAGE_NAME}`}
            onClick={handleNewPatientReminder}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.patientReminder.list}`}
          columns={columns}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PATIENT_REMINDER_CONSTANTS.PAGE_NAME}`}
      >
        <PatientReminderForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDeleteConfirm}
        boolHook={deleteForm}
        btnText={currentData?.patientCode}
      />
    </>
  );
};

export default PatientReminderIndex;
