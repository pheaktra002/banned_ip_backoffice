import { Receipt as PaymentIcon } from '@mui/icons-material';
import { Box, Typography, CardContent } from '@mui/material';

const PatientPaymentEmptyState = () => (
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
      <PaymentIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
      <Typography variant="h6" color="text.secondary" gutterBottom>
        No Payment Records Found
      </Typography>
      <Typography variant="body2" color="text.disabled">
        No payment records found for the specified criteria.
        <br />
        Try adjusting your search filters or date range.
      </Typography>
    </Box>
  </CardContent>
);

export default PatientPaymentEmptyState;
