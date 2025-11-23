import { alpha, useTheme } from '@mui/material/styles';
import { Card, Grid, Stack, Divider, Typography, CardContent } from '@mui/material';

import { IListStockFields } from '../../list-stock/types';


interface InvoiceInfoCardProps {
  stockListData: IListStockFields;
}

export default function StockInfoCard({ stockListData }: InvoiceInfoCardProps) {
  const theme = useTheme();

  return (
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
            Stock-in Information
          </Typography>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Invoice Number:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {stockListData?.invoiceNumber || 'N/A'}
              </Typography>
            </Stack>
            <Divider />
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Supplier:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {stockListData?.supplier || 'N/A'}
              </Typography>
            </Stack>
            <Divider />
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Campus:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {stockListData?.campus || 'N/A'}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Grid>
  );
}
