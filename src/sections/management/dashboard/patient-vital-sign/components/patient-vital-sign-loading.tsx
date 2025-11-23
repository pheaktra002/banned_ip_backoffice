import { Box, Typography, CircularProgress } from '@mui/material';

const PatientVitalSignLoading = () => (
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
            Loading vital signs...
        </Typography>
    </Box>
);

export default PatientVitalSignLoading; 