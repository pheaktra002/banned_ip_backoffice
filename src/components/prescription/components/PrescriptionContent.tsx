import { Stack, Typography } from '@mui/material';

import { ReturnType } from 'src/hooks/use-boolean';

import { PatientDTO } from 'src/models/treatment/patient-dto';
import { PatientVitalSignDTO } from 'src/models/treatment/vital-sign-dto';

import ListPatientMedicine from 'src/sections/management/opd/management/dx-rx/patient-medicine/list-patient-medicine';

import { TPrescriptionDetail } from 'src/types/treatment';

import MedicineFormModal from './MedicineFormModal';
import NoPrescriptionState from './NoPrescriptionState';
// import StockSelectionModal from './StockSelectionModal';
// import PharmacyStockSelection from './PharmacyStockSelection';
import PharmacyStockSelectionModal from './PharmacyStockSelectionModal';

interface PrescriptionContentProps {
    visitId: string;
    showTitle?: boolean;
    prescriptionNumber?: string | null;
    isDispensed?: boolean;
    visitCampus?: string;
    patient?: PatientDTO;
    vitalSign?: PatientVitalSignDTO;
    // Modal states
    stockSelectionModalOpen: ReturnType;
    medicineFormModalOpen: ReturnType;

    // Medicine management
    selectedStock: TPrescriptionDetail | null;
    editMode: boolean;

    // Handlers
    handleAddMedicine: () => void;
    handleEditMedicine: (medicineData: any) => void;
    handleSelectStock: (stock: TPrescriptionDetail) => void;
    handleFormClose: () => void;
}

export default function PrescriptionContent({
    visitId,
    showTitle = true,
    prescriptionNumber,
    isDispensed,
    visitCampus,
    stockSelectionModalOpen,
    medicineFormModalOpen,
    selectedStock,
    editMode,
    handleAddMedicine,
    handleEditMedicine,
    handleSelectStock,
    handleFormClose,
    patient,
    vitalSign,
}: PrescriptionContentProps) {
    return (
        <>
            {/* Only show title when no prescription exists */}
            {showTitle && !prescriptionNumber && (
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2, mb: 2 }}>
                    <Typography variant="h6">Prescription</Typography>
                </Stack>
            )}

            {/* No prescription state */}
            {!prescriptionNumber ? (
                <NoPrescriptionState visitId={visitId} />
            ) : (
                /* Prescription exists - let ListPatientMedicine handle everything */
                <ListPatientMedicine
                    isDispensed={isDispensed ?? false}
                    prescriptionNumber={prescriptionNumber}
                    handleAddMedicine={handleAddMedicine}
                    handleEditMedicine={handleEditMedicine}
                />
            )}

            {/* Modals */}
            {/** Keep the old StockSelectionModal commented for rollback */}
            {/* <StockSelectionModal
                patient={patient}
                vitalSign={vitalSign}
                isOpen={stockSelectionModalOpen}
                onSelectStock={handleSelectStock}
                visitCampus={visitCampus}
            /> */}

            <PharmacyStockSelectionModal
                isOpen={stockSelectionModalOpen}
                visitId={visitId}
                onSelectStock={handleSelectStock}
                patient={patient}
                vitalSign={vitalSign}
            />

            <MedicineFormModal
                isOpen={medicineFormModalOpen}
                onClose={handleFormClose}
                editMode={editMode}
                stockData={selectedStock}
            />
        </>
    );
} 