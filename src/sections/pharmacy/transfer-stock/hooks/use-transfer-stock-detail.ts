import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';
import { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { deleteApi, submitApi } from 'src/api/api-form';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import { IBgColor } from 'src/types/bg';

import { IDetailStockFields } from '../../list-stock/types';
import { TransferDetailItem, TransferStockDetailState } from '../types';

interface UseTransferStockDetailProps {
  transferListId: string;
}

export function useTransferStockDetail({ transferListId }: UseTransferStockDetailProps) {
  const PageName = 'Transfer Stock';

  // State management
  const [state, setState] = useState<TransferStockDetailState>({
    refreshPage: false,
    currentData: null,
    stockData: undefined,
    message: '',
    snackBarBg: 'success',
  });

  // Boolean hooks
  const snackBar = useBoolean(false);
  const openTransferForm = useBoolean();
  const openStockForm = useBoolean();
  const deleteForm = useBoolean();
  const confirmTransferModal = useBoolean();

  // Fetch transfer list data
  const transferMainResponse = useGetSWR(`${endpoints.transferStock.store}/${transferListId}`);
  const transferMainData = transferMainResponse?.data?.data;
  const isTransfered = transferMainData?.isTransfered;
  const { mutate: mutateTransferMain } = transferMainResponse || {};

  const transferDetailResponse = useGetSWR(`${endpoints.transferStock.details(transferListId)}`);
  const transferDetailData: TransferDetailItem[] = transferDetailResponse?.data?.data;
  const { mutate: mutateTransferDetail } = transferDetailResponse || {};


  // Form validation schema
  const EventSchema = Yup.object().shape({
    quantity: Yup.number()
      .typeError('Quantity must be a number')
      .min(0, 'Quantity must be at least 0')
      .max(state.stockData?.stockInHand || 0, `Current stock in hand is ${state.stockData?.stockInHand || 0}`)
      .required('Quantity is required'),
    fromCampus: Yup.string(),
    toCampus: Yup.string(),
  });

  // Form methods
  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: state.currentData || {
      fromCampus: '',
      toCampus: '',
      quantity: 0,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  // Update form values when currentData changes
  useEffect(() => {
    if (state.currentData) {
      reset(state.currentData);
    } else {
      reset({
        fromCampus: '',
        toCampus: '',
        quantity: 0,
      });
    }
  }, [state.currentData, reset]);

  // Helper functions
  const updateState = (updates: Partial<TransferStockDetailState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const doneSubmit = (fullMessage = '') => {
    generalDoneSubmit({
      setSnackBarBg: (bg: IBgColor) => updateState({ snackBarBg: bg }),
      fullMessage,
      setRefreshPage: (refresh: boolean) => updateState({ refreshPage: refresh }),
      setMessage: (msg: string) => updateState({ message: msg }),
      setCurrentData: (data: any) => updateState({ currentData: data }),
      snackBar,
      currentData: state.currentData,
      PageName,
    });
  };

  const handleError = (text: string) => {
    generalHandleError({
      setMessage: (msg: string) => updateState({ message: msg }),
      setSnackBarBg: (bg: IBgColor) => updateState({ snackBarBg: bg }),
      snackBar,
      text
    });
  };

  // API handling functions
  const handleAddToTransfer = handleSubmit(async (formData: any) => {
    if (!transferListId) {
      enqueueSnackbar('Please create a transfer first', { variant: 'warning' });
      return;
    }

    try {
      const payload = {
        transferListId,
        medicineDetailStockId: state.stockData?.id,
        quantity: formData.quantity,
      };

      const response = await submitApi(`${endpoints.transferStock.detail.store}`, payload);

      if (response.data.success) {
        updateState({ refreshPage: !state.refreshPage });
        openStockForm.onFalse();
        openTransferForm.onFalse();
        enqueueSnackbar(response.data.message || 'Item added to transfer', { variant: 'success' });
      } else {
        enqueueSnackbar(response.data.message || 'Failed to add item', { variant: 'error' });
      }

      mutateTransferDetail();
      reset();
    } catch (error) {
      handleError(error instanceof Error ? error.message : String(error));
    }
  });

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.transferStock.detail.delete}/${state.currentData.id}`);
      if (res?.success) {
        doneSubmit('Delete item success');
        updateState({ refreshPage: true });
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(String(e));
    }
    deleteForm.onFalse();
  };

  const handleMarkTransfer = async () => {
    try {
      const url = `${endpoints.transferStock.store}/${transferListId}/mark-transfer`;
      const response = await submitApi(url, null);

      if (response?.data?.success) {
        enqueueSnackbar(response.data.message || 'Stock transfer successful', {
          variant: 'success',
        });

        // Immediately revalidate the transfer list data to update the UI
        if (mutateTransferMain) {
          await mutateTransferMain();
        }

        updateState({ refreshPage: true });
        confirmTransferModal.onFalse();
      } else {
        enqueueSnackbar(response.data.message || 'Failed to make stock transfer', {
          variant: 'error',
        });
      }
    } catch (error) {
      enqueueSnackbar(`${(error as Error).message || 'Something went wrong'}`, { variant: 'error' });
    }
  };

  const handleSelectStock = (row: IDetailStockFields) => {
    updateState({ stockData: row });
    openTransferForm.onTrue();
  };

  const setCurrentData = (data: any) => {
    updateState({ currentData: data });
  };

  return {
    state,
    updateState,
    transferMainData,
    transferDetailData,
    isTransfered,
    methods,
    isSubmitting,
    mutateTransferDetail,
    booleans: {
      snackBar,
      openTransferForm,
      openStockForm,
      deleteForm,
      confirmTransferModal,
    },
    handlers: {
      handleAddToTransfer,
      handleDelete,
      handleMarkTransfer,
      handleSelectStock,
      setCurrentData,
    },
  };
} 