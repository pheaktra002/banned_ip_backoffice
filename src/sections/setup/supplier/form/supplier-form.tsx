import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box } from '@mui/system';
import { Grid } from '@mui/material';

import Required from 'src/components/customize/required';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

import { Supplier } from '../type';
import { useBoolean } from '../../../../hooks/use-boolean';
import { IFormSubmit } from '../../../../types/form-submit';
import FormAction from '../../../../components/customize/form-action';
import { generalSubmitForm } from '../../../../constants/constant-function';

export default function SupplierForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const EventSchema = Yup.object().shape({
    name: Yup.string().required('Supplier name is required'),
    address: Yup.string().required('Supplier address is required'),
    contactName: Yup.string().required('Contact name is required'),
    contactPhone: Yup.string().required('Phone is required'),
  });

  const addSaveAndMore = useBoolean();

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    getValues,
    setValue,
  } = methods;

  const transformData = (data: Record<string, any>): Supplier => ({
    id: data.id,
    name: data.name,
    address: data.address,
    contactName: data.contactName,
    contactPhone: data.contactPhone,
  });

  const onSubmit = handleSubmit(async (eventData) => {
    const dataService = transformData(eventData);
    const id = currentEvent ? currentEvent.id : null;
    dataService.id = id;
    await generalSubmitForm({
      id,
      formUrl,
      onClose,
      onError,
      addSaveAndMore,
      setValue,
      getValues,
      onDone,
      eventData: dataService,
    });
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction
        onClose={onClose}
        isSubmitting={isSubmitting}
        // addSaveAndMore={currentEvent ? undefined : addSaveAndMore}
      >
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(1, 1fr)',
                md: 'repeat(1, 1fr)',
              }}
              sx={{ p: 2 }}
            >
              <input type="hidden" name="id" />
              <RHFTextField type="text" name="name" label={<Required title="Name" />} />
              <RHFTextField type="text" name="address" label={<Required title="Address" />} />
              <RHFTextField
                type="text"
                name="contactName"
                label={<Required title="Contact Name" />}
              />
              <RHFTextField
                type="text"
                name="contactPhone"
                label={<Required title="Contact Phone" />}
              />
            </Box>
          </Grid>
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
