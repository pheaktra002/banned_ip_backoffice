import { useBoolean } from 'src/hooks/use-boolean';

export function usePrescriptionModals() {
    const medicineFormModal = useBoolean();
    const stockSelectionModal = useBoolean();

    return {
        medicineFormModal,
        stockSelectionModal,
    };
} 