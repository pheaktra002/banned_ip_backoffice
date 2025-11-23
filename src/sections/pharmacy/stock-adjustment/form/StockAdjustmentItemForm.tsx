import * as yup from "yup";
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from "notistack";
import { yupResolver } from "@hookform/resolvers/yup";

import { Typography } from "@mui/material";

import { endpoints } from "src/utils/axios";

import { submitApi, handleUpdate } from "src/api/api-form";

import FormAction from "src/components/customize/form-action";
import FormProvider from "src/components/hook-form/form-provider";
import InputList, { inputListType } from "src/components/customize/input-list";

import { StockAdjustmentType, StockAdjustmentItem } from "../types";
import { useStockAdjustmentDetail } from "../detail/StockAdjustmentDetailContext";

interface StockAdjustmentItemFormProps {
  stock?: any;
  item?: StockAdjustmentItem; // Add item prop for edit mode
  onClose: () => void;
  onDone: () => void;
}

const StockAdjustmentItemForm = ({ stock, item, onClose, onDone }: StockAdjustmentItemFormProps) => {
  console.log(stock, item);

  const { data } = useStockAdjustmentDetail();
  const adjustmentId = data?.stockAdjustment.id;
  const campus = data?.stockAdjustment.campus;

  // Determine if we're in edit mode
  const isEditMode = Boolean(item);

  const formInput: inputListType[] = [
    {
      name: 'adjustmentType', label: 'Adjustment Type',
      type: 'select',
      required: true,
      options: [
        { value: StockAdjustmentType.INCREASE, label: 'Increase' },
        { value: StockAdjustmentType.DECREASE, label: 'Decrease' },
      ]
    },
    { name: 'quantity', label: 'Quantity', type: 'number', required: true },
  ];

  const schema = yup.object().shape({
    adjustmentType: yup.string().required('Adjustment Type is required'),
    quantity: yup.number().required('Quantity is required'),
  });

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      adjustmentType: item?.adjustmentType || StockAdjustmentType.INCREASE,
      quantity: item?.quantity || 0,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (formData: any) => {
    try {
      if (isEditMode && item?.id) {
        // Update existing item
        const updateEndpoint = endpoints.stockAdjustmentItem.update(item.id);
        const updateData = {
          quantity: formData.quantity,
          adjustmentType: formData.adjustmentType,
        };

        const { data: response } = await handleUpdate(updateEndpoint, updateData);
        enqueueSnackbar(response.message, { variant: response.success ? 'success' : 'error' });
      } else {
        // Create new item
        const postData = {
          adjustmentId,
          campus,
          stockId: stock.id,
          quantity: formData.quantity,
          adjustmentType: formData.adjustmentType,
        };

        const { data: response } = await submitApi(endpoints.stockAdjustmentItem.store, postData);
        enqueueSnackbar(response.message, { variant: response.status ? 'success' : 'error' });
      }

      onClose();
    } catch (error) {
      enqueueSnackbar(error.message, { variant: 'error' });
    }

    onDone();
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <Typography variant="h6" sx={{ mb: 3 }}>
          {isEditMode ? 'Edit' : 'Add'} Adjustment Item: {stock?.itemName || item?.itemName}
        </Typography>
        <InputList setValue={setValue} list={formInput} />
      </FormAction>
    </FormProvider>
  )
};

export default StockAdjustmentItemForm;