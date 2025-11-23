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
import { TInsertFieldClinic, HospitalLookUpTypes } from '../type';
import FormAction from '../../../../components/customize/form-action';
import { generalSubmitForm } from '../../../../constants/constant-function';

export default function ClinicForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const { data: lookupHospital } = useLookup(`${endpoints.hospital.lookup}`);
  const listHospital = Array.isArray(lookupHospital?.data) ? lookupHospital.data : [];

  const EventSchema = Yup.object().shape({
    name: Yup.string().required('Clinic is required'),
    address: Yup.string().required('Address is required'),
    hospitalId: Yup.object().required('Hospital is required'),
  });

  const addSaveAndMore = useBoolean();
  const defaultValues: TInsertFieldClinic = useMemo(
    () => ({
      name: currentEvent?.name || '',
      address: currentEvent?.address || '',
      hospitalId:
        (currentEvent?.hospitalId && {
          id: currentEvent.hospitalId,
          name: currentEvent?.hospitalName,
        }) ||
        null, // ID only
      hospitalName: currentEvent?.hospitalName || '',
    }),
    [currentEvent]
  );
  console.log('currentEvent', currentEvent);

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
  const transformData = (data: Record<string, any>): TInsertFieldClinic => ({
    id: data.id || undefined, // Optional ID if provided
    name: data.name,
    address: data.address,
    hospitalId: data.hospitalId?.id || null, // Just the ID field
    hospitalName: data.hospitalId?.name || '', // Just the Name field
  });
  const onSubmit = handleSubmit(async (eventData) => {
    console.log('eventData', eventData);
    const dataClinic = transformData(eventData);
    const id = currentEvent ? currentEvent.id : null;
    dataClinic.id = id;
    await generalSubmitForm({
      id,
      formUrl,
      onClose,
      onError,
      addSaveAndMore,
      setValue,
      getValues,
      onDone,
      eventData: dataClinic,
    });
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction
        onClose={onClose}
        isSubmitting={isSubmitting}
        addSaveAndMore={currentEvent ? undefined : addSaveAndMore}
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
                type="text"
                name="name"
                label={<Required title="Clinic Name" />}
                sx={{
                  gridColumn: { xs: 'span 2', sm: 'span 2', md: 'span 2' },
                }}
              />
              <RHFTextField
                type="text"
                name="address"
                label={<Required title="Address" />}
                sx={{
                  gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                  row: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                }}
              />
              <RHFAutocomplete
                name="hospitalId"
                label={<Required title="Hospital" />}
                placeholder="Choose Hospital"
                fullWidth
                options={listHospital}
                getOptionLabel={(option) => (option as HospitalLookUpTypes).name}
                isOptionEqualToValue={(option: HospitalLookUpTypes, value: HospitalLookUpTypes) =>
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
