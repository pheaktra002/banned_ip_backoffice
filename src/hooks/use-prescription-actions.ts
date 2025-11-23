import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import { useTreatment } from 'src/auth/context/management/treatment-context';

export const usePrescriptionActions = (visitId?: string) => {
    const [isCreatingPrescription, setIsCreatingPrescription] = useState(false);
    const { state, refreshData } = useTreatment();
    const { handleSubmit } = useForm();

    // Extract prescription data from global state
    const prescriptionData = state?.data?.prescription;
    const patientId = state?.data?.patient?.id;
    const patientCode = state?.data?.patient?.patientCode;
    const prescriptionNumber = prescriptionData?.number;
    const isDispensed = prescriptionData?.dispensed;

    const handleCreatePrescription = handleSubmit(async () => {
        const effectiveVisitId = visitId || state?.data?.visit?.id;

        if (!effectiveVisitId) {
            enqueueSnackbar('Error: Missing visit ID', { variant: 'error' });
            return;
        }

        if (isCreatingPrescription) return;

        try {
            setIsCreatingPrescription(true);
            const response = await submitApi(endpoints.prescription.create, {
                visitId: effectiveVisitId,
                patientId,
                patientCode,
            });

            enqueueSnackbar(response.data.message, {
                variant: response.data.success ? 'success' : 'warning',
            });

            if (response.data.success) {
                refreshData();
            }
        } catch (error: any) {
            enqueueSnackbar(`Error: ${error?.message || 'Something went wrong'}`, { variant: 'error' });
        } finally {
            setIsCreatingPrescription(false);
        }
    });

    return {
        isCreatingPrescription,
        prescriptionData,
        prescriptionNumber,
        isDispensed,
        handleCreatePrescription,
    };
}; 