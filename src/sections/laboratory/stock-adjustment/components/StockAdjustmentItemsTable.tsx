import { useState } from "react";
import { enqueueSnackbar } from "notistack";

import { useBoolean } from "src/hooks/use-boolean";

import { endpoints } from "src/utils/axios";

import { deleteApi } from "src/api/api-form";

import MyModal from "src/components/customize/my-modal";

import LaboratoryStockSelection from "./LaboratoryStockSelection";
import StockAdjustmentItemForm from "../form/StockAdjustmentItemForm";
import StockAdjustmentItemsTableView from "./StockAdjustmentItemsTableView";
import { isDraft, StockAdjustmentItem, StockAdjustmentStatus } from "../types";
import { useStockAdjustmentDetail } from "../detail/StockAdjustmentDetailContext";

const StockAdjustmentItemsTable = () => {
  const openStockModal = useBoolean();
  const openStockItemForm = useBoolean();
  const [selectedStock, setSelectedStock] = useState<any>(null);
  const [editingItem, setEditingItem] = useState<StockAdjustmentItem | null>(null);
  const { data, refetch } = useStockAdjustmentDetail();
  const items = data?.adjustmentItems;
  const draft = isDraft(data?.stockAdjustment?.status || StockAdjustmentStatus.DRAFT);

  const handleSelectStock = (stock: any) => {
    setSelectedStock(stock);
    setEditingItem(null); // Clear editing item when adding new
    openStockItemForm.onTrue();
  };

  const handleAddItem = () => {
    openStockModal.onTrue();
  };

  const handleEditItem = (item: StockAdjustmentItem) => {
    setEditingItem(item);
    setSelectedStock(null); // Clear selected stock when editing
    openStockItemForm.onTrue();
  };

  const handleDeleteItem = async (item: StockAdjustmentItem) => {
    try {
      const deleteEndpoint = endpoints.stockAdjustmentItem.delete(item.id);
      const response = await deleteApi(deleteEndpoint);

      if (response?.success) {
        enqueueSnackbar(response.message, { variant: 'success' });
        refetch();
      } else {
        enqueueSnackbar(response?.message || 'Failed to delete item', { variant: 'error' });
      }
    } catch (error) {
      enqueueSnackbar(error.message || 'Failed to delete item', { variant: 'error' });
    }
  };

  const handleFormClose = () => {
    setSelectedStock(null);
    setEditingItem(null);
    openStockItemForm.onFalse();
  };

  const handleFormDone = () => {
    openStockItemForm.onFalse();
    openStockModal.onFalse();
    setSelectedStock(null);
    setEditingItem(null);
    refetch();
  };

  return (
    <>
      <StockAdjustmentItemsTableView
        items={items || []}
        title="Adjustment Items"
        showAddButton={draft}
        onAddItem={handleAddItem}
        onEditItem={draft ? handleEditItem : undefined}
        onDeleteItem={draft ? handleDeleteItem : undefined}
        cardProps={{ sx: { p: 3 } }}
        showTitle
      />

      <MyModal
        width="lg"
        hookBoolean={openStockModal}
      >
        <LaboratoryStockSelection
          campus={data?.stockAdjustment?.campus ?? 'MTT'}
          onSelectStock={handleSelectStock}
        />
      </MyModal>

      <MyModal
        hookBoolean={openStockItemForm}
      >
        <StockAdjustmentItemForm
          stock={selectedStock}
          item={editingItem || undefined}
          onClose={handleFormClose}
          onDone={handleFormDone}
        />
      </MyModal>
    </>
  );
};

export default StockAdjustmentItemsTable;