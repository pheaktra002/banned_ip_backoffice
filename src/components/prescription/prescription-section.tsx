import React from 'react';
import { useParams } from 'react-router-dom';

import { Box, Card } from '@mui/material';

import { usePrescriptionModals } from 'src/hooks/use-prescription-modals';
import { useMedicineManagement } from 'src/hooks/use-medicine-management';
import { usePrescriptionActions } from 'src/hooks/use-prescription-actions';

import { PatientDTO } from 'src/models/treatment/patient-dto';
import { PatientVitalSignDTO } from 'src/models/treatment/vital-sign-dto';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import PrescriptionContent from './components/PrescriptionContent';

interface PrescriptionSectionProps {
    visitId?: string | null;
    showCard?: boolean;
    showTitle?: boolean;
}

export default function PrescriptionSection({
    visitId,
    showCard = true,
    showTitle = true
}: PrescriptionSectionProps) {
    const { state } = useTreatment();

    // take from param if visitId is not provided
    const { visitId: visitIdParam } = useParams();
    const effectiveVisitId = visitId ?? visitIdParam;

    // Use prescription actions hook
    const { prescriptionNumber, isDispensed } = usePrescriptionActions(effectiveVisitId);

    // Modal management
    const { medicineFormModal, stockSelectionModal } = usePrescriptionModals();

    // Medicine management logic
    const {
        selectedStock,
        editMode,
        handleAddMedicine,
        handleSelectStock,
        handleEditMedicine,
        handleFormClose,
    } = useMedicineManagement({ medicineFormModal, stockSelectionModal });

    // Determine if we should show card wrapper
    const shouldShowCardWrapper = showCard && !prescriptionNumber;

    const content = (
        effectiveVisitId && (
            <PrescriptionContent
                visitId={effectiveVisitId}
                showTitle={showTitle}
                prescriptionNumber={prescriptionNumber}
                isDispensed={isDispensed}
                visitCampus={state?.data?.visit?.campus ?? undefined}
                stockSelectionModalOpen={stockSelectionModal}
                medicineFormModalOpen={medicineFormModal}
                selectedStock={selectedStock}
                editMode={editMode}
                handleAddMedicine={handleAddMedicine}
                handleEditMedicine={handleEditMedicine}
                handleSelectStock={handleSelectStock}
                handleFormClose={handleFormClose}
                patient={state?.data?.patient as PatientDTO}
                vitalSign={state?.data?.vitalSigns?.findLast((vitalSign) => vitalSign.visitId === effectiveVisitId) as PatientVitalSignDTO}
            />
        )
    );

    return shouldShowCardWrapper ? (
        <Card>
            {content}
        </Card>
    ) : (
        <Box>
            {content}
        </Box>
    );
} 