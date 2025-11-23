import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { Paper, Stack, FormLabel, Typography, FormControl } from '@mui/material';

import { fetcher, endpoints } from 'src/utils/axios';

import { submitApi, handleUpdate } from 'src/api/api-form';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import SpacingBox from 'src/components/ui/spacing-box';
import { enqueueSnackbar } from 'src/components/snackbar';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFRadioGroup } from 'src/components/hook-form';
import InputList, { inputListType } from 'src/components/customize/input-list';

const MEDICATION_TIMING_OPTIONS = [
  { label: 'After meal', value: 'afterMeal' },
  { label: 'Before meal', value: 'beforeMeal' },
  { label: 'With meal', value: 'withMeal' },
];

const MEDICATION_DURATION_OPTIONS = [
  { label: 'Use until finish', value: 'untilFinish' },
  { label: 'Use when necessary', value: 'takeWhenNeed' },
];

export default function PatientMedicineForm({
  onClose,
  stockData,
  editMode = false,
}: {
  onClose: () => void;
  stockData: any;
  editMode?: boolean;
}) {
  const { state, refreshData } = useTreatment();
  const prescriptionData = state?.data?.prescription;
  const campus = state?.data?.visit?.campus;
  const visitId = state?.data?.visit?.id;

  const [isLoading, setIsLoading] = useState(false);
  const [maxQuantity, setMaxQuantity] = useState<number>(0);

  useEffect(() => {
    const fetchStockInfo = async () => {
      if (editMode && stockData && stockData.medicineId) {
        setIsLoading(true);
        try {
          const response = await fetcher(
            `${endpoints.listStock.detail.totalStock(stockData.medicineId)}?campus=${campus}`
          );
          if (response.data) {
            const totalStock = response.data || 0;
            setMaxQuantity(totalStock);
          } else {
            enqueueSnackbar('Failed to fetch stock information', { variant: 'error' });
          }
        } catch (error) {
          console.error('Error fetching stock info:', error);
          enqueueSnackbar(`Error: ${error.message || 'Failed to fetch stock data'}`, {
            variant: 'error',
          });
        } finally {
          setIsLoading(false);
        }
      } else if (!editMode && stockData) {
        setMaxQuantity(stockData.totalStock || 0);
      }
    };

    fetchStockInfo();
  }, [campus, editMode, stockData]);

  const formInput: inputListType[] = [
    {
      name: 'quantity',
      label: `Quantity (Available: ${maxQuantity})`,
      type: 'number',
      required: true,
      disabled: isLoading,
    },
    { name: 'takeMorning', label: 'Morning', type: 'number', width: { md: 6 } },
    { name: 'takeAfternoon', label: 'Afternoon', type: 'number', width: { md: 6 } },
    { name: 'takeEvening', label: 'Evening', type: 'number', width: { md: 6 } },
    { name: 'takeNight', label: 'Night', type: 'number', width: { md: 6 } },
    { name: 'note', label: 'Note', type: 'text', required: false, rows: 3 },
  ];

  // Update validation schema to match form inputs
  const validationSchema = Yup.object().shape({
    quantity: Yup.number()
      .typeError('Quantity must be a number')
      .min(1, 'Quantity must be at least 1')
      .max(maxQuantity, `Quantity cannot exceed available stock (${maxQuantity})`)
      .required('Quantity is required'),
    takeMorning: Yup.number()
      .typeError('Morning dose must be a number')
      .min(0, 'Morning dose must be at least 0')
      .required('Morning dose is required'),
    takeAfternoon: Yup.number()
      .typeError('Afternoon dose must be a number')
      .min(0, 'Afternoon dose must be at least 0')
      .required('Afternoon dose is required'),
    takeEvening: Yup.number()
      .typeError('Evening dose must be a number')
      .min(0, 'Evening dose must be at least 0')
      .required('Evening dose is required'),
    takeNight: Yup.number()
      .typeError('Night dose must be a number')
      .min(0, 'Night dose must be at least 0')
      .required('Night dose is required'),
    medicationTime: Yup.string().required('Please select a usage timing'),
    medicationUsage: Yup.string().required('Please select a usage duration'),
    note: Yup.string(),
  });

  // Determine initial values based on whether we're in edit mode
  const defaultValues = {
    quantity: stockData?.quantity || 1,
    note: stockData?.note || '',
    takeMorning: stockData?.takeMorning || 0,
    takeAfternoon: stockData?.takeAfternoon || stockData?.takeAfterNoon || 0,
    takeEvening: stockData?.takeEvening || 0,
    takeNight: stockData?.takeNight || 0,
    medicationTime: (() => {
      if (stockData?.beforeMeal) return 'beforeMeal';
      if (stockData?.afterMeal) return 'afterMeal';
      if (stockData?.withMeal) return 'withMeal';
      return 'afterMeal'; // Default to afterMeal if no value provided
    })(),
    medicationUsage: (() => {
      if (stockData?.untilFinish) return 'untilFinish';
      if (stockData?.takeWhenNeed) return 'takeWhenNeed';
      return 'untilFinish'; // Default to untilFinish if no value provided
    })(),
  };

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(validationSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (formData) => {
    const prescriptionId = prescriptionData?.id;

    if (!prescriptionId) {
      enqueueSnackbar('Error: Missing prescription ID', { variant: 'error' });
      return;
    }

    try {
      let payload;

      if (editMode) {
        // When editing, we need the ID of the existing prescription detail
        payload = {
          id: stockData.id, // This is the prescription detail ID
          prescriptionId,
          quantity: formData.quantity,
          takeMorning: formData.takeMorning,
          takeAfternoon: formData.takeAfternoon,
          takeEvening: formData.takeEvening,
          takeNight: formData.takeNight,
          beforeMeal: formData.medicationTime === 'beforeMeal',
          afterMeal: formData.medicationTime === 'afterMeal',
          withMeal: formData.medicationTime === 'withMeal',
          untilFinish: formData.medicationUsage === 'untilFinish',
          takeWhenNeed: formData.medicationUsage === 'takeWhenNeed',
          note: formData.note,
          // Keep existing data for fields that shouldn't change during edit
          medicineId: stockData.medicineId,
          stockId: stockData.stockId,
          medicineName: stockData.medicineName,
          unitCost: stockData.purchaseCost,
          unitPrice: stockData.unitPrice,
          campus: stockData.campus,
        };
      } else {
        payload = {
          prescriptionId,
          quantity: formData.quantity,
          takeMorning: formData.takeMorning,
          takeAfternoon: formData.takeAfternoon,
          takeEvening: formData.takeEvening,
          takeNight: formData.takeNight,
          beforeMeal: formData.medicationTime === 'beforeMeal',
          afterMeal: formData.medicationTime === 'afterMeal',
          withMeal: formData.medicationTime === 'withMeal',
          untilFinish: formData.medicationUsage === 'untilFinish',
          takeWhenNeed: formData.medicationUsage === 'takeWhenNeed',
          note: formData.note,
          stockId: stockData.id, // This is the stock ID (not prescription detail ID)
          medicineId: stockData.itemId,
          medicineName: stockData.itemName,
          unitCost: stockData.purchaseCost,
          unitPrice: stockData.unitPrice || stockData.retailCost,
          campus: stockData.campus,
          visitId,
        };
      }

      let response;

      if (editMode) {
        // Update existing prescription detail
        response = await handleUpdate(
          `${endpoints.prescription.detail.update}/${stockData.id}`,
          payload
        );
      } else {
        // Create new prescription detail
        response = await submitApi(endpoints.prescription.detail.create, payload);
      }

      if (response.data.success) {
        enqueueSnackbar(
          response.data.message || `Medicine ${editMode ? 'updated' : 'added'} successfully`,
          {
            variant: 'success',
          }
        );
        refreshData(); // Make sure to refresh the data
        onClose();
      } else {
        enqueueSnackbar(
          response.data.message || `Failed to ${editMode ? 'update' : 'add'} medicine`,
          {
            variant: 'warning',
          }
        );
      }
    } catch (error) {
      console.error(`Error ${editMode ? 'updating' : 'creating'} prescription detail:`, error);
      enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <Typography variant="h6">
          Medicine: {stockData?.itemName} {stockData?.strength} || {stockData?.medicineForm}
        </Typography>

        <SpacingBox />

        {isLoading ? (
          <Typography>Loading stock information...</Typography>
        ) : (
          <>
            <InputList setValue={setValue} list={formInput} />

            <Paper elevation={3} sx={{ p: 3, mt: 2, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Usage Information
              </Typography>

              <Stack spacing={3}>
                {/* Usage Timing */}
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Usage Timing
                  </FormLabel>
                  <RHFRadioGroup name="medicationTime" options={MEDICATION_TIMING_OPTIONS} />
                </FormControl>

                {/* Usage Duration */}
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Usage Duration
                  </FormLabel>
                  <RHFRadioGroup name="medicationUsage" options={MEDICATION_DURATION_OPTIONS} />
                </FormControl>
              </Stack>
            </Paper>
          </>
        )}
      </FormAction>
    </FormProvider>
  );
}
