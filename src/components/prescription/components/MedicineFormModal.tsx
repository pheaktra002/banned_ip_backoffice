import { ReturnType } from 'src/hooks/use-boolean';

import MyModal from 'src/components/customize/my-modal';

import PatientMedicineForm from 'src/sections/management/opd/management/dx-rx/patient-medicine/form/patient-medicine-form';

import { TPrescriptionDetail } from 'src/types/treatment';

interface MedicineFormModalProps {
    isOpen: ReturnType;
    onClose: () => void;
    editMode: boolean;
    stockData: TPrescriptionDetail | null;
}

export default function MedicineFormModal({
    isOpen,
    onClose,
    editMode,
    stockData,
}: MedicineFormModalProps) {
    return (
        <MyModal width="lg" hookBoolean={isOpen}>
            <PatientMedicineForm
                editMode={editMode}
                stockData={stockData}
                onClose={onClose}
            />
        </MyModal>
    );
} 