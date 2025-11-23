import { enqueueSnackbar } from 'notistack';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

export function useTreatmentActions(visitId: string, refreshData: () => void) {
    // Mark visit as treated
    const markVisitAsTreated = async () => {
        try {
            const url = endpoints.visit.markTreated(visitId);
            const response = await submitApi(url, null);

            enqueueSnackbar(response.data.message, {
                variant: response.data.success ? 'success' : 'warning',
            });
        } catch (error: any) {
            console.error('Error marking visit as treated:', error);
            enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, { variant: 'error' });
        }

        refreshData();
    };

    // Handle more actions button
    const handleMoreActions = (action: string) => {
        switch (action) {
            case 'TREATED':
                markVisitAsTreated();
                break;
            default:
                console.log(`No handler defined for action: ${action}`);
                break;
        }
    };

    return {
        markVisitAsTreated,
        handleMoreActions,
    };
} 