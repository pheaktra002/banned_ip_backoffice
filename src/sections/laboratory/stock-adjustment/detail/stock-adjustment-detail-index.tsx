import {
  Box,
  Grid,
  Card,
  Fade,
  Alert,
  Skeleton,
  Typography
} from "@mui/material";

import StockAdjustmentInfoCard from "../components/StockAdjustmentInfoCard";
import StockAdjustmentSignatures from "../components/StockAdjustmentSignatures";
import StockAdjustmentItemsTable from "../components/StockAdjustmentItemsTable";
import { useStockAdjustmentDetail, StockAdjustmentDetailProvider } from "./StockAdjustmentDetailContext";

const StockAdjustmentDetailContent = () => {
  const { data, loading, error } = useStockAdjustmentDetail();

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Stock Adjustment Detail
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <Box p={2}>
                <Skeleton variant="text" width="60%" height={32} />
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="rectangular" width="100%" height={120} sx={{ mt: 2 }} />
              </Box>
            </Card>
          </Grid>
          <Grid item xs={12} md={8}>
            <Card>
              <Box p={2}>
                <Skeleton variant="text" width="40%" height={32} />
                <Skeleton variant="rectangular" width="100%" height={300} sx={{ mt: 2 }} />
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Box>
    );
  }

  if (!data) return null;

  const stockAdjustment = data?.stockAdjustment;

  return (
    <Fade in timeout={500}>
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          flexWrap: 'wrap',
          gap: 2
        }}>
          <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Stock Adjustment Detail
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage and review inventory adjustments
            </Typography>
          </Box>
        </Box>
        <Grid container spacing={3}>
          {/* Left Panel: Request Information & Signatures */}
          <Grid item xs={12} md={4}>
            <Box>
              <StockAdjustmentInfoCard
                stockAdjustment={stockAdjustment}
                showTitle
              />
              <Box mt={3}>
                <StockAdjustmentSignatures />
              </Box>
            </Box>
          </Grid>
          {/* Right Panel: Items Table */}
          <Grid item xs={12} md={8}>
            <StockAdjustmentItemsTable />
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );
};

const StockAdjustmentDetailIndex = () => (
  <StockAdjustmentDetailProvider>
    <StockAdjustmentDetailContent />
  </StockAdjustmentDetailProvider>
);

export default StockAdjustmentDetailIndex;