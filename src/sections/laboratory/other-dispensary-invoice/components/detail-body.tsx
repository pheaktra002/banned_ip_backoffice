import { Stack } from '@mui/system';
import { alpha, useTheme } from '@mui/material/styles';
import { Grid, Card, Divider, Typography, CardContent } from '@mui/material';

import { LoadingScreen } from 'src/components/loading-screen';

import { useOtherDispensaryInvoice } from '../provider';
import DetailDispenseTable from './detail-dispense-table';

const DetailBody = () => {
  const theme = useTheme();
  const { invoiceHeader, isLoading } = useOtherDispensaryInvoice();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Grid container spacing={2} sx={{ mt: 0.5 }}>
      <Grid item xs={12} md={3}>
        <Card
          sx={{
            mb: 3,
            boxShadow: theme.customShadows.z4,
            bgcolor: alpha(theme.palette.primary.lighter, 0.2),
          }}
        >
          <CardContent>
            <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.primary.darker }}>
              {`${invoiceHeader?.medicineType} Other Dispensary Information`}
            </Typography>

            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Campus:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {invoiceHeader?.campus || 'N/A'}
                </Typography>
              </Stack>
              <Divider />

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Medicine Type:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {invoiceHeader?.medicineType || 'N/A'}
                </Typography>
              </Stack>
              <Divider />

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Dispensary Type:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {invoiceHeader?.dispensaryType || 'N/A'}
                </Typography>
              </Stack>
              <Divider />

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Remark:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {invoiceHeader?.remark || 'N/A'}
                </Typography>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Grid>

      <DetailDispenseTable />
    </Grid>
  );
};

export default DetailBody;
