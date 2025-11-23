import React from 'react';

import PrescriptionSection from 'src/components/prescription/prescription-section';


interface PatientMedicineIndexProps {
  visitId?: string | null;
}

const PatientMedicineIndex = ({ visitId }: PatientMedicineIndexProps) => (
  <PrescriptionSection visitId={visitId} showCard={false} />
);

export default PatientMedicineIndex;
