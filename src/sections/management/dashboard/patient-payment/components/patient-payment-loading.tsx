import { Box, Typography, CircularProgress } from '@mui/material';

const PatientPaymentLoading = () => (
    <Box
        sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 8,
        }}
    >
        <CircularProgress size={40} sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
            Loading payment records...
        </Typography>
    </Box>
);

export default PatientPaymentLoading; 