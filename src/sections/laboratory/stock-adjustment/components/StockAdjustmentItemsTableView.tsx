import React from "react";

import { Inventory2Outlined } from "@mui/icons-material";
import {
  Box,
  Card,
  Table,
  Paper,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  CardContent,
  TableContainer
} from "@mui/material";

import ActionBtn from "src/components/customize/action-btn";

import StockAdjustmentItemRow from "./StockAdjustmentItemRow";

interface StockAdjustmentItemsTableViewProps {
  items: any[];
  title?: string;
  showAddButton?: boolean;
  onAddItem?: () => void;
  cardProps?: any;
  showTitle?: boolean;
  onEditItem?: (item: any) => void;
  onDeleteItem?: (item: any) => void;
}

const StockAdjustmentItemsTableView = ({
  items,
  title = "Adjustment Items",
  showAddButton = false,
  onAddItem,
  cardProps = {},
  showTitle = true,
  onEditItem,
  onDeleteItem
}: StockAdjustmentItemsTableViewProps) => {

  const defaultCardProps = {
    sx: {
      ...cardProps.sx
    }
  };

  return (
    <Card {...defaultCardProps}>
      <CardContent>
        {showTitle && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" fontWeight={600}>
              {title}
            </Typography>
            {showAddButton && onAddItem && (
              <ActionBtn title="Add Item" sIcon="eva:plus-fill" onClick={onAddItem} />
            )}
          </Box>
        )}

        {items && items.length > 0 ? (
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Item Name</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Adjustment</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Stock Before</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Stock After</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item, idx) => (
                  <StockAdjustmentItemRow
                    key={idx}
                    item={item}
                    onEdit={onEditItem}
                    onDelete={onDeleteItem}
                    showActions={Boolean(onEditItem || onDeleteItem)}
                  />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 200,
            bgcolor: 'grey.50',
            borderRadius: 2,
            border: '2px dashed #eee'
          }}>
            <Inventory2Outlined sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No Items Found
            </Typography>
            <Typography variant="body2" color="text.disabled">
              This adjustment request doesn&apos;t contain any items.
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StockAdjustmentItemsTableView; 