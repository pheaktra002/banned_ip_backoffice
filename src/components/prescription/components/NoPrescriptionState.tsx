import { Box, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

import PrescriptionCreateButton from '../prescription-create-button';

interface NoPrescriptionStateProps {
    visitId: string;
}

export default function NoPrescriptionState({ visitId }: NoPrescriptionStateProps) {
    return (
        <Box sx={{ textAlign: 'center', py: 4 }}>
            <Iconify
                icon="medical-icon:i-pharmacy"
                sx={{
                    width: 64,
                    height: 64,
                    color: 'text.disabled',
                    mb: 2,
                }}
            />
            <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                No Prescription Added
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                Click Create Prescription to start documenting patient medications
            </Typography>
            <PrescriptionCreateButton visitId={visitId} />
        </Box>
    );
} 