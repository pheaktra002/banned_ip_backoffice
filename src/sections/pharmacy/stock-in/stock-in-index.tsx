import { useParams } from 'react-router';
import { enqueueSnackbar } from 'notistack';

import { Grid } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import axiosInstance, { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import ActionBtn from 'src/components/customize/action-btn';
import NoCardContainer from 'src/components/customize/no-card-container';
import CusConfirmDialog from 'src/components/customize/cus-confirm-dialog';

import { ItemType, isPharmacy, ItemTypeValue } from 'src/types/item-type';

import StockInTable from './components/stock-in-table';
import StockInfoCard from './components/invoice-info-card';

interface StockInIndexPageProps {
  stockListType?: ItemTypeValue;
}

const StockInIndex = ({ stockListType = ItemType.PHARMACY }: StockInIndexPageProps) => {
  const params = useParams();
  const { data, mutate } = useGetSWR(`${endpoints.listStock.get(params.stockId || '')}`);
  const confirmStockIn = useBoolean();
  const stockListData = data?.data;
  const isAddedStock = stockListData?.isStockIn;

  const handleAddStock = async () => {
    if (!params.stockId) {
      enqueueSnackbar('Stock ID is required', { variant: 'error' });
      return;
    }

    const url = `${endpoints.listStock.detail.addStock(params.stockId)}`;

    try {
      const response = await axiosInstance.post(url);
      enqueueSnackbar(response.data.message, {
        variant: response.data.success ? 'success' : 'error',
      });
      mutate();
      confirmStockIn.onFalse();
    } catch (error: any) {
      console.log("error", error)
      const message = error?.message || 'An unexpected error occurred';
      enqueueSnackbar(message, { variant: 'error' });
    }
  };

  return (
    <NoCardContainer
      title={`${isPharmacy(stockListType) ? 'Medicine' : 'Laboratory'} Stock-in`}
      path={paths.pharmacy.viewStock(stockListData?.id || '')}
      action={
        !isAddedStock && (
          <ActionBtn color="primary" title="Stock-in Now" onClick={confirmStockIn.onTrue} />
        )
      }
    >
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <StockInfoCard stockListData={stockListData} />
        <StockInTable stockListType={stockListType} stockListData={stockListData} mutate={mutate} />
      </Grid>

      <CusConfirmDialog
        open={confirmStockIn}
        onClose={confirmStockIn.onFalse}
        onConfirm={handleAddStock}
        title="Confirm Stock-in Medicine"
        message="Are you sure to confirm stock-in these medicines? This action can not be rolled back."
      />
    </NoCardContainer>
  );
};

export default StockInIndex;
