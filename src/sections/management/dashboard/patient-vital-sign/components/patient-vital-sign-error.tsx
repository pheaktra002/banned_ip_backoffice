import { Box, Alert, Typography } from '@mui/material';

interface PatientVitalSignErrorProps {
    error: string;
}

const PatientVitalSignError = ({ error }: PatientVitalSignErrorProps) => (
    <Box sx={{ py: 3 }}>
        <Alert severity="error">
            <Typography variant="body2">
                {error}
            </Typography>
        </Alert>
    </Box>
);

export default PatientVitalSignError; 