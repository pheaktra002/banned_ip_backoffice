import { Box, Alert, Typography } from '@mui/material';

interface PatientPaymentErrorProps {
    error: string;
}

const PatientPaymentError = ({ error }: PatientPaymentErrorProps) => (
    <Box sx={{ py: 3 }}>
        <Alert severity="error">
            <Typography variant="body2">
                {error}
            </Typography>
        </Alert>
    </Box>
);

export default PatientPaymentError; 