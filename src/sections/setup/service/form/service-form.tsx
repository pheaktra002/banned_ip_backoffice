import * as Yup from 'yup';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box } from '@mui/system';
import { Grid } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';

import Required from 'src/components/customize/required';
import FormProvider, { RHFTextField, RHFAutocomplete } from 'src/components/hook-form';

import { useBoolean } from '../../../../hooks/use-boolean';
import { IFormSubmit } from '../../../../types/form-submit';
import { CategoryLookUpTypes, TInsertFieldService } from '../type';
import FormAction from '../../../../components/customize/form-action';
import { generalSubmitForm } from '../../../../constants/constant-function';

export default function ServiceForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const { data: lookupCategory } = useLookup(`${endpoints.category.lookup}`);
  const listCategory = Array.isArray(lookupCategory?.data) ? lookupCategory.data : [];
  const EventSchema = Yup.object().shape({
    code: Yup.string().required('Service Code is required'),
    serviceName: Yup.string().required('Service Name is required'),
  });

  const addSaveAndMore = useBoolean();
  const defaultValues: TInsertFieldService = useMemo(
    () => ({
      code: currentEvent?.code || '',
      serviceName: currentEvent?.serviceName || '',
      categoryId:
        (currentEvent?.categoryId && {
          id: currentEvent.categoryId,
          categoryName: currentEvent?.categoryName,
        }) ||
        null, // ID only
    }),
    [currentEvent]
  );
  console.log(currentEvent);

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    getValues,
    setValue,
  } = methods;
  const transformData = (data: Record<string, any>): TInsertFieldService => ({
    code: data.code,
    serviceName: data.serviceName,
    categoryId: data.categoryId?.id || null, // Just the ID field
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
                sm: 'repeat(2, 1fr)',
                md: 'repeat(2, 1fr)',
              }}
              sx={{ p: 2 }}
            >
              <RHFTextField
                name="code"
                label={<Required title="Service Code" />}
                sx={{
                  gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                }}
              />
              <RHFTextField
                name="serviceName"
                label={<Required title="Service Name" />}
                sx={{
                  gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                }}
              />
              <RHFAutocomplete
                name="categoryId"
                label="Category"
                placeholder="Choose Category"
                fullWidth
                options={listCategory}
                getOptionLabel={(option) => (option as CategoryLookUpTypes).categoryName}
                isOptionEqualToValue={(option: CategoryLookUpTypes, value: CategoryLookUpTypes) =>
                  option.id === value.id
                }
                sx={{
                  gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
