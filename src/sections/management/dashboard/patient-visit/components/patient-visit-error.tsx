import {
    Alert,
    AlertTitle,
} from '@mui/material';

interface PatientVisitErrorProps {
    error: string;
}

const PatientVisitError = ({ error }: PatientVisitErrorProps) => (
    <Alert severity="error" sx={{ mt: 2 }}>
        <AlertTitle>Error</AlertTitle>
        {error}
    </Alert>
);

export default PatientVisitError; 