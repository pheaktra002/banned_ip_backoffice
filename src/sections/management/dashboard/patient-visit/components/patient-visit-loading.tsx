import {
    Paper,
    Typography,
    CircularProgress,
} from '@mui/material';

const PatientVisitLoading = () => (
    <Paper sx={{ p: 4, textAlign: 'center', mt: 2 }}>
        <CircularProgress sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
            Loading patient visits...
        </Typography>
    </Paper>
);

export default PatientVisitLoading; 