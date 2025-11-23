import { Box, Stack } from '@mui/system';
import { Button, CardHeader } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useParams } from 'src/routes/hooks';

import Iconify from 'src/components/iconify';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';

import TransferInfoCard from './components/transfer-info-card';
import QuantityFormModal from './components/quantity-form-modal';
import TransferDetailTable from './components/transfer-detail-table';
import ConfirmTransferModal from './components/confirm-transfer-modal';
import { useTransferStockDetail } from './hooks/use-transfer-stock-detail';
import TransferStockSelectionModal from './components/transfer-stock-selection-modal';
import { createStockColumns, createDefaultStockFilterProp } from './config/table-configs';

const TransferStockDetail = () => {
  const PageName = 'Transfer Stock';
  const params = useParams();
  const { transferListId } = params;

  const {
    state,
    transferMainData,
    isTransfered,
    methods,
    isSubmitting,
    booleans,
    handlers,
  } = useTransferStockDetail({ transferListId: transferListId || '' });

  if (!transferListId) {
    return <div>Transfer List ID is required</div>;
  }

  // Table configurations
  const stockColumns = createStockColumns({
    onSelectStock: handlers.handleSelectStock,
  });

  const defaultStockFilterProp = createDefaultStockFilterProp(transferMainData);

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.pharmacy.transferStock.root}
        action={
          !isTransfered && (
            <ActionBtn
              color="primary"
              title="Transfer Now"
              onClick={booleans.confirmTransferModal.onTrue}
            />
          )
        }
        snackBar={booleans.snackBar}
        snackBarText={state.message}
        snackBarBg={state.snackBarBg}
      >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="flex-start">
          <TransferInfoCard transferListData={transferMainData} />
          <Box sx={{ flex: 1 }}>
            {!isTransfered && (
              <CardHeader
                sx={{ mb: 3 }}
                action={
                  <Button
                    color="inherit"
                    variant="contained"
                    startIcon={<Iconify icon="material-symbols:add" />}
                    onClick={booleans.openStockForm.onTrue}
                  >
                    Add Medicine to Transfer
                  </Button>
                }
              />
            )}
            <TransferDetailTable transferListId={transferListId} />
          </Box>
        </Stack>
      </MyContainer >

      <QuantityFormModal
        isOpen={booleans.openTransferForm}
        methods={methods}
        onSubmit={handlers.handleAddToTransfer}
        isSubmitting={isSubmitting}
        currentData={state.currentData}
        pageName={PageName}
      />

      <TransferStockSelectionModal
        isOpen={booleans.openStockForm}
        stockColumns={stockColumns}
        defaultFilterProp={defaultStockFilterProp}
      />

      <ConfirmTransferModal
        isOpen={booleans.confirmTransferModal}
        onConfirm={handlers.handleMarkTransfer}
      />

      <DeleteModal
        onDelete={handlers.handleDelete}
        boolHook={booleans.deleteForm}
        btnText={state.currentData?.name}
      />
    </>
  );
};

export default TransferStockDetail;