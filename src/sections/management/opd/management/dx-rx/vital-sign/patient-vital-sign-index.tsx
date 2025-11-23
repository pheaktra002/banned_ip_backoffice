import { useCallback } from 'react';

import { useBoolean } from 'src/hooks/use-boolean';

import ListPatientVitalSign from './list-patient-vital-sign';

const PatientVitalSignIndex = () => {
  const openStockForm = useBoolean();

  const handleMoreActions = useCallback(() => {
    openStockForm.onTrue();
  }, [openStockForm]);

  return (
    <ListPatientVitalSign
      title="Patient Vital Signs"
      handleMoreActions={handleMoreActions}
    />
  );
};

export default PatientVitalSignIndex;
