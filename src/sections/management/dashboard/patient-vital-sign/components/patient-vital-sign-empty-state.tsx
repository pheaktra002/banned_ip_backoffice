import { Box, Card, Typography, CardContent } from '@mui/material';
import { MonitorHeart as VitalSignIcon } from '@mui/icons-material';

const PatientVitalSignEmptyState = () => (
    <Card>
        <CardContent>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 6,
                    textAlign: 'center',
                }}
            >
                <VitalSignIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                    No Vital Signs Found
                </Typography>
                <Typography variant="body2" color="text.disabled">
                    No vital sign records found for the selected date range.
                    <br />
                    Try adjusting your search criteria.
                </Typography>
            </Box>
        </CardContent>
    </Card>
);

export default PatientVitalSignEmptyState; 