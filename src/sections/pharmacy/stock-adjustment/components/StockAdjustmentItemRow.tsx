import React from "react";

import { Box, Chip, TableRow, TableCell, Typography } from "@mui/material";

import ActionPopover from "src/components/customize/action-popover";

import { isIncrease, StockAdjustmentItem } from "../types";

interface StockAdjustmentItemRowProps {
  item: StockAdjustmentItem;
  onEdit?: (item: StockAdjustmentItem) => void;
  onDelete?: (item: StockAdjustmentItem) => void;
  showActions?: boolean;
}

const StockAdjustmentItemRow: React.FC<StockAdjustmentItemRowProps> = ({
  item,
  onEdit,
  onDelete,
  showActions = true
}) => {
  let finalStock: number | string = 'N/A';
  if (item.stockInHandSnapshot !== null && item.quantity !== null) {
    if (isIncrease(item.adjustmentType)) {
      finalStock = item.stockInHandSnapshot + item.quantity;
    } else {
      finalStock = item.stockInHandSnapshot - item.quantity;
    }
  }

  const handleEdit = () => {
    onEdit?.(item);
  };

  const handleDelete = () => {
    onDelete?.(item);
  };

  return (
    <TableRow>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography variant="body2" fontWeight={500}>{item.itemName || 'Unknown Item'}</Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="body2"
            fontWeight={600}
            sx={{ ml: 1, color: isIncrease(item.adjustmentType) ? 'success.main' : 'error.main' }}
          >
            {isIncrease(item.adjustmentType) ? '+' : '-'}{item.quantity || 0}
          </Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Chip
          label={item.adjustmentType || 'Unknown'}
          size="small"
          color={isIncrease(item.adjustmentType) ? 'success' : 'error'}
          variant="filled"
          sx={{ fontWeight: 500 }}
        />
      </TableCell>
      <TableCell>
        <Typography variant="body2" fontWeight={500}>{item.stockInHandSnapshot ?? 'N/A'}</Typography>
      </TableCell>
      <TableCell>
        <Typography
          variant="body2"
          fontWeight={600}
          sx={{ color: isIncrease(item.adjustmentType) ? 'success.main' : 'error.main' }}
        >
          {finalStock}
        </Typography>
      </TableCell>
      {showActions && (
        <TableCell>
          <ActionPopover
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </TableCell>
      )}
    </TableRow>
  );
};

export default StockAdjustmentItemRow;