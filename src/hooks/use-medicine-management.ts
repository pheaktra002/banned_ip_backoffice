import { useState, useCallback } from 'react';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import { TPrescriptionDetail } from 'src/types/treatment';

interface UseMedicineManagementProps {
    medicineFormModal: {
        onTrue: () => void;
        onFalse: () => void;
    };
    stockSelectionModal: {
        onTrue: () => void;
        onFalse: () => void;
    };
}

export function useMedicineManagement({
    medicineFormModal,
    stockSelectionModal
}: UseMedicineManagementProps) {
    const { refreshData } = useTreatment();
    const [selectedStock, setSelectedStock] = useState<TPrescriptionDetail | null>(null);
    const [editMode, setEditMode] = useState(false);

    // Add new medicine flow - Open stock selection first
    const handleAddMedicine = useCallback(() => {
        setEditMode(false);
        stockSelectionModal.onTrue();
    }, [stockSelectionModal]);

    // After selecting stock, proceed to medicine form
    const handleSelectStock = useCallback(
        (stock: TPrescriptionDetail) => {
            setSelectedStock(stock);
            stockSelectionModal.onFalse();
            medicineFormModal.onTrue();
        },
        [stockSelectionModal, medicineFormModal]
    );

    // Edit existing medicine flow - Go directly to form with the medicine data
    const handleEditMedicine = useCallback(
        (medicineData: any) => {
            setEditMode(true);
            setSelectedStock(medicineData);
            medicineFormModal.onTrue();
        },
        [medicineFormModal]
    );

    // Handle form close and cleanup
    const handleFormClose = useCallback(() => {
        medicineFormModal.onFalse();
        setSelectedStock(null);
        refreshData();
    }, [medicineFormModal, refreshData]);

    return {
        selectedStock,
        editMode,
        handleAddMedicine,
        handleSelectStock,
        handleEditMedicine,
        handleFormClose,
    };
} 