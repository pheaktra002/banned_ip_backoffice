import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Typography } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { generalSubmitForm } from 'src/constants/constant-function';

import FormProvider from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';
import SpacingBox from 'src/components/ui/spacing-box';
import FormAction from 'src/components/customize/form-action';
import { LoadingScreen } from 'src/components/loading-screen';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { ItemType } from 'src/types/item-type';

import { useOtherDispensaryInvoice } from '../provider';

export default function OtherDispensaryInvoiceDetailForm({
  medicineType = ItemType.PHARMACY,
  stockData,
  onDone,
  onClose,
  onError,
}: any) {
  const { invoiceHeader, isLoading } = useOtherDispensaryInvoice();
  const { enqueueSnackbar } = useSnackbar();
  const EventSchema = Yup.object().shape({
    quantity: Yup.number()
      .required('Quantity is required')
      .typeError('Quantity must be a number')
      .positive('Quantity must be positive')
      .max(
        stockData.stockInHand,
        `Quantity cannot exceed available stock (${stockData.stockInHand})`
      )
      .integer('Quantity must be a whole number'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
  });

  if (isLoading) {
    return <LoadingScreen />;
  }

  const formInput: inputListType[] = [
    { name: 'quantity', label: 'Quantity', type: 'number', required: true },
    { name: 'remark', label: 'Remark', type: 'text' },
  ];

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (eventData: any) => {
    try {
      const payload = {
        ...eventData,
        medicineType,
        medicineName: stockData.itemName,
        medicineId: stockData.itemId,
        medicineDetailStockId: stockData.id,
        invoiceNumber: invoiceHeader?.invoiceNumber,
        campus: invoiceHeader?.campus,
      };

      console.log('current event', stockData);
      console.log('detail-form.tsx handleSubmit submitData', payload);

      await generalSubmitForm({
        id: null,
        formUrl: endpoints.medicine.otherDispensaryDetail.store,
        onClose,
        onError,
        addSaveAndMore: false,
        setValue,
        getValues: null,
        onDone,
        eventData: payload,
      });
    } catch (error) {
      console.error(error);
      enqueueSnackbar(`${error}`, { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <Typography variant="h6">
          {stockData.itemName}
        </Typography>
        <SpacingBox />
        <InputList setValue={setValue} list={formInput} />
      </FormAction>
    </FormProvider>
  );
}
