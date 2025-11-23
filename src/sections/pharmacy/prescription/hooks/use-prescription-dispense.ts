
import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

import { enqueueSnackbar } from 'src/components/snackbar';

export function usePrescriptionDispense(refreshData: () => void) {
    const markAsDispensed = async (prescriptionId: String) => {
        try {
            const url = endpoints.prescription.markDispensed(prescriptionId);
            const { data } = await submitApi(url, null);

            enqueueSnackbar(data.message, {
                variant: data.success ? 'success' : 'error',
            });

            refreshData();
        } catch (error) {
            console.error('Error marking Prescription as dispensed:', error);
            enqueueSnackbar(error, { variant: 'error' });
        }
    };

    return { markAsDispensed };
}
