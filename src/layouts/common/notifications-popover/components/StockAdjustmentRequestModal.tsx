import React, { useState } from "react";
import { enqueueSnackbar } from "notistack";

import {
  Cancel,
  CheckCircle,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";

import { useNotifications } from "src/hooks/use-notifications";

import { endpoints } from "src/utils/axios";

import { handleUpdate } from "src/api/api-form";

import StockAdjustmentInfoCard from "src/sections/pharmacy/stock-adjustment/components/StockAdjustmentInfoCard";
import StockAdjustmentItemsTableView from "src/sections/pharmacy/stock-adjustment/components/StockAdjustmentItemsTableView";

import { INotification } from "src/types/notification";

interface Props {
  notification: INotification;
  onClose?: () => void;
  onApprovalAction?: () => void;
}

const StockAdjustmentRequestModal = ({ notification, onClose, onApprovalAction }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Extract adjustment data from notification
  const adjustmentData = notification.data?.adjustment;
  const stockAdjustment = adjustmentData?.stockAdjustment;
  const adjustmentItems = adjustmentData?.adjustmentItems || [];

  const { mutate } = useNotifications();

  if (!adjustmentData || !stockAdjustment) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" color="error">
          No adjustment data available
        </Typography>
      </Box>
    );
  }

  const handleApprove = async () => {
    if (!stockAdjustment.id) return;

    setIsSubmitting(true);
    try {
      const response = await handleUpdate(
        `${endpoints.stockAdjustment.approve(stockAdjustment.id)}?notificationId=${notification.id}`,
        {
          notificationId: notification.id,
        }
      );

      enqueueSnackbar(response.data.message, { variant: response.data.success ? 'success' : 'error' });
      mutate();
      onApprovalAction?.();
      onClose?.();
    } catch (error: any) {
      enqueueSnackbar(error?.message || 'Failed to approve stock adjustment', { variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async () => {
    if (!stockAdjustment.id) return;

    setIsSubmitting(true);
    try {
      const response = await handleUpdate(
        `${endpoints.stockAdjustment.reject(stockAdjustment.id)}?notificationId=${notification.id}`,
        {}
      );

      enqueueSnackbar(response.data.message, { variant: response.data.success ? 'success' : 'error' });
      mutate();
      onApprovalAction?.();
      onClose?.();
    } catch (error: any) {
      enqueueSnackbar(error?.message || 'Failed to reject stock adjustment', { variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const canApproveOrReject = stockAdjustment.status === 'REQUESTED' || stockAdjustment.status === 'PROCESSING';

  return (
    <Box sx={{ px: 3, pb: 5 }}>
      {/* Stock Adjustment Info */}
      <StockAdjustmentInfoCard
        stockAdjustment={stockAdjustment}
        showTitle={false}
        cardProps={{ sx: { mb: 3 } }}
      />

      {/* Adjustment Items Table */}
      <StockAdjustmentItemsTableView
        items={adjustmentItems}
        title="Adjustment Items"
        showAddButton={false}
        cardProps={{ sx: { mb: 3 } }}
        showTitle
      />

      {/* Action Buttons */}
      {canApproveOrReject && (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            variant="outlined"
            color="error"
            startIcon={isSubmitting ? <CircularProgress size={16} /> : <Cancel />}
            onClick={handleReject}
            disabled={isSubmitting}
            sx={{ minWidth: 120 }}
          >
            {isSubmitting ? 'Rejecting...' : 'Reject'}
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={isSubmitting ? <CircularProgress size={16} /> : <CheckCircle />}
            onClick={handleApprove}
            disabled={isSubmitting}
            sx={{ minWidth: 120 }}
          >
            {isSubmitting ? 'Approving...' : 'Approve'}
          </Button>
        </Box>
      )}

      {!canApproveOrReject && (
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            This stock adjustment has already been {stockAdjustment.status.toLowerCase()}.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default StockAdjustmentRequestModal;