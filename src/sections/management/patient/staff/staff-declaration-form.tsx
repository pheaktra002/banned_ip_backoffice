import * as Yup from 'yup';
import { useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box } from '@mui/system';
import { Card, Grid, MenuItem } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { poster, endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { ResponseData } from 'src/auth/types';
import { handleUpdate } from 'src/api/api-form';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import { TPatient, TInsertFieldStaffDeclaration } from '../types';

// ----------------------------------------------------------------------

type TProps = {
  onClose: VoidFunction;
  currentData: TPatient;
};

export default function StaffDeclarationForm({ onClose, currentData }: TProps) {
  console.log('staff declaration form current data: ', currentData);
  const { enqueueSnackbar } = useSnackbar();
  const isHidden = useBoolean();

  const staffDeclarationUrl = `${endpoints.staffDeclaration.create}/patient/${currentData.id}`;

  const { data: staffDeclarationRes } = useGetSWR(staffDeclarationUrl);

  const staffDeclarationData = staffDeclarationRes?.data;

  console.log('staff declaration data', staffDeclarationData);

  // Validate fields in form
  const EventSchema = Yup.object().shape({
    cardId: Yup.string().max(15, 'Card ID must be at most 15 characters'),
    name: Yup.string().required('Name is required').max(100, 'Name must be at most 100 characters'),
    gender: Yup.string().required(),
    relationship: Yup.string()
      .required('Relationship is required')
      .max(50, 'Relationship must be at most 50 characters'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      cardId: staffDeclarationData?.cardId || '',
      name: staffDeclarationData?.name || '',
      gender: staffDeclarationData?.gender || '',
      relationship: staffDeclarationData?.relationship || '',
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  useEffect(() => {
    if (staffDeclarationData) {
      reset({
        cardId: staffDeclarationData.cardId || '',
        name: staffDeclarationData.name || '',
        gender: staffDeclarationData.gender || '',
        relationship: staffDeclarationData.relationship || '',
      });
    }
  }, [staffDeclarationData, reset]);

  // reformat before dispatch to endpoint
  const transformData = (data: Record<string, any>): TInsertFieldStaffDeclaration => ({
    patientId: currentData.id,
    patientName: `${currentData.nameEn} | ${currentData.nameKh}`,
    name: data.name,
    cardId: data.cardId,
    gender: data.gender, // <-- Add this line
    relationship: data.relationship,
    ...(staffDeclarationData && { id: staffDeclarationData?.id }),
  });

  const handleCreate = async (url: string, data: TInsertFieldStaffDeclaration) => {
    const res = await poster(url, data);
    return res.data as ResponseData<TInsertFieldStaffDeclaration>;
  };

  const handleUpdateStaffDeclaration = async (url: string, data: TInsertFieldStaffDeclaration) => {
    const res = await handleUpdate(url, data);
    return res.data as ResponseData<TInsertFieldStaffDeclaration>;
  };

  const onSubmit = handleSubmit(async (eventData) => {
    try {
      const dataSubmit = transformData(eventData);
      const url = endpoints.staffDeclaration.create;

      console.log('Submitting data:', dataSubmit);

      // Determine whether to create or update based on staffDeclarationData existence
      const res = staffDeclarationData
        ? await handleUpdateStaffDeclaration(`${url}/${dataSubmit.id}`, dataSubmit)
        : await handleCreate(url, dataSubmit);

      const { message, success } = res;

      if (success) {
        reset();
        onClose();
        enqueueSnackbar(`${message}`, { variant: 'success' });
      } else {
        enqueueSnackbar(`${message}`, { variant: 'warning' });
      }
    } catch (e) {
      console.error(e);
      enqueueSnackbar(`${e}`, { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} hideSubmit={isHidden.value}>
        <Grid container gap={2}>
          <Grid item xs={12} md={12}>
            <Card sx={{ p: 3 }}>
              <Box
                rowGap={3}
                columnGap={2}
                display="grid"
                gridTemplateColumns={{
                  xs: 'repeat(1, 1fr)',
                  sm: 'repeat(2, 1fr)',
                }}
              >
                <RHFTextField name="cardId" label="Card ID" inputProps={{ maxLength: 15 }} />

                <RHFTextField
                  name="name"
                  label={<Required title="Name" />}
                  inputProps={{ maxLength: 100 }}
                />

                <RHFSelect name="gender" label={<Required title="Gender" />}>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                </RHFSelect>

                <RHFTextField
                  name="relationship"
                  label={<Required title="Relationship" />}
                  inputProps={{ maxLength: 50 }}
                />
              </Box>
            </Card>
          </Grid>
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
