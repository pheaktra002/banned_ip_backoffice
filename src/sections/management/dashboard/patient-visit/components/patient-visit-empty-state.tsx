import {
    Paper,
    Typography,
} from '@mui/material';
import { SearchOff as SearchOffIcon } from '@mui/icons-material';

const PatientVisitEmptyState = () => (
    <Paper
        sx={{
            p: 4,
            textAlign: 'center',
            bgcolor: 'grey.50',
            border: '1px dashed',
            borderColor: 'grey.300',
            borderRadius: 2,
            mt: 2,
        }}
    >
        <SearchOffIcon sx={{ width: 64, height: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
            No patient visits found
        </Typography>
        <Typography variant="body2" color="text.disabled">
            Try adjusting your date range and search again
        </Typography>
    </Paper>
);

export default PatientVisitEmptyState; 