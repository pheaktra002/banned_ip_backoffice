import dayjs from 'dayjs';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Typography } from '@mui/material';

import { useMainValueList } from 'src/hooks/use-main-value-list';

import { submitApi } from 'src/api/api-form';
import { ResponseData } from 'src/auth/types';

import FormProvider from 'src/components/hook-form';
import SpacingBox from 'src/components/ui/spacing-box';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IFormSubmit } from 'src/types/form-submit';
import { ItemTypeValue } from 'src/types/item-type';

export default function StockInForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
  itemType,
}: IFormSubmit & { itemType: ItemTypeValue }) {
  const { enqueueSnackbar } = useSnackbar();
  const params = useParams();
  const madeInList = useMainValueList('Country');

  // Form input configuration
  const formInput: inputListType[] = [
    { name: 'madeIn', label: 'Made In', type: 'select', options: madeInList },
    { name: 'expiredDate', label: 'Expired Date', type: 'date', required: true },
    { name: 'purchaseCost', label: 'Purchase Cost', type: 'number', required: true },
    { name: 'purchaseQuantity', label: 'Purchase Quantity', type: 'number', required: true },
  ];

  // Create validation schema based on formInput
  const validationFields = formInput?.reduce(
    (schema, field) => {
      if (field.required) {
        if (field.type === 'number') {
          schema[field.name] = Yup.number().required(`${field.label} is required`);
        } else if (field.type === 'date') {
          schema[field.name] = Yup.string().required(`${field.label} is required`);
        } else {
          schema[field.name] = Yup.string().required(`${field.label} is required`);
        }
      }
      return schema;
    },
    {} as Record<string, any>
  );

  const StockInSchema = Yup.object().shape(validationFields);

  // Set up the form with proper default values
  const defaultValues = currentEvent
    ? {
      ...currentEvent,
      expiredDate: currentEvent.expiredDate ? dayjs(currentEvent.expiredDate) : null,
    }
    : {
      madeIn: '',
      itemId: currentEvent.id,
      itemName: currentEvent.brandName || currentEvent.itemName,
      itemType,
      expiredDate: null,
      purchaseCost: 0,
      purchaseQuantity: 0,
      stockInHand: 0,
      isActive: true,
      supplier: '',
      isFromStockTransfer: false,
    };

  const methods = useForm({
    resolver: yupResolver(StockInSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const transformData = (data: any) => ({
    listStockId: params.stockId,
    itemId: currentEvent.id,
    campus: currentEvent.campus,
    itemName: currentEvent.brandName || currentEvent.itemName,
    itemType,
    madeIn: data.madeIn,
    expiredDate: data.expiredDate ? dayjs(data.expiredDate).valueOf() : null,
    purchaseCost: Number(data.purchaseCost),
    purchaseQuantity: Number(data.purchaseQuantity),
    stockInHand: Number(data.purchaseQuantity),
    supplier: currentEvent.supplier,
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const dataSubmit = transformData(data);
      const response = await submitApi(formUrl, dataSubmit);

      const { success, message } = response.data as ResponseData<any>;

      if (success) {
        enqueueSnackbar(message || 'Stock in saved successfully', { variant: 'success' });
      } else {
        enqueueSnackbar(message || 'Failed to save stock in', { variant: 'warning' });
      }

      onDone?.();
    } catch (error) {
      console.error('Submit stock in got error:', error);
      enqueueSnackbar(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`, {
        variant: 'error',
      });
      onError?.(error);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <Typography variant="h6">{currentEvent.brandName || currentEvent.itemName}</Typography>
        <SpacingBox />
        <InputList setValue={setValue} list={formInput} />
      </FormAction>
    </FormProvider>
  );
}
