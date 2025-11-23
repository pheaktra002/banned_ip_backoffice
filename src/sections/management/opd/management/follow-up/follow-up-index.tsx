import React, { useCallback } from 'react';
import { useParams } from 'react-router-dom';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import ListFollowUp from './list-follow-up';
import FollowUpForm from './follow-up-form';
import { endpoints } from '../../../../../utils/axios';
import { useBoolean } from '../../../../../hooks/use-boolean';
import MyModal from '../../../../../components/customize/my-modal';

// ================================================================

const ConstActionsName = {
  ADD_FOLLOWUP: 'ADD_FOLLOWUP',
};

export default function FollowUpIndex() {
  const openForm = useBoolean();
  const PageName = 'Follow up';

  const { state, refreshData } = useTreatment();

  const followUpData = state?.data?.followup || [];
  const patientId = state?.data?.patient?.id || '';
  const params = useParams();
  const visitId = params.visitId?.toString() || '0';

  const handleMoreActions = useCallback(
    (action: string) => {
      if (action) {
        switch (action) {
          case ConstActionsName.ADD_FOLLOWUP:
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
      <ListFollowUp
        title="Treatment Follow-ups"
        handleMoreActions={handleMoreActions}
        tableData={followUpData}
        tableLabels={[
          { id: 'followupDate', label: 'Followup Date' },
          { id: 'note', label: 'Note' },
          { id: 'doctorName', label: 'Doctor' },
          { id: '', label: 'Actions' },
        ]}
      />

      <MyModal hookBoolean={openForm} formName={`New ${PageName}`}>
        <FollowUpForm
          onClose={() => {
            refreshData();
            openForm.onFalse();
          }}
          formUrl={endpoints.followUp.store}
          currentEvent={{ patientId, visitId }}
        />
      </MyModal>
    </>
  );
}
