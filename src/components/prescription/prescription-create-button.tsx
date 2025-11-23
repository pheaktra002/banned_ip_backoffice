import React from 'react';

import Button from '@mui/material/Button';

import { usePrescriptionActions } from 'src/hooks/use-prescription-actions';

import Iconify from 'src/components/iconify';

interface PrescriptionCreateButtonProps {
    visitId: string;
    variant?: 'contained' | 'outlined' | 'text';
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
    fullWidth?: boolean;
}

export default function PrescriptionCreateButton({
    visitId,
    variant = 'contained',
    color = 'inherit',
    fullWidth = false
}: PrescriptionCreateButtonProps) {
    const { isCreatingPrescription, handleCreatePrescription } = usePrescriptionActions(visitId);

    return (
        <Button
            color={color}
            variant={variant}
            fullWidth={fullWidth}
            startIcon={<Iconify icon="material-symbols:add" />}
            onClick={handleCreatePrescription}
            disabled={isCreatingPrescription}
        >
            {isCreatingPrescription ? 'Creating...' : 'Create Prescription'}
        </Button>
    );
} 