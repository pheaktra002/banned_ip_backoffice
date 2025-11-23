import * as Yup from 'yup';
import { useMemo } from 'react';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box } from '@mui/system';
import { Card } from '@mui/material';
import Container from '@mui/material/Container';

import { ResponseData } from 'src/auth/types';
import { submitApi, handleUpdate } from 'src/api/api-form';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

import { TVitalSignForm } from '../../patient/types';

type Props<T> = {
  currentEvent: T;
  patientId: string;
  onClose: VoidFunction;
  formUrl: string;
  onSuccess: VoidFunction;
};

export default function VitalSignForm({
  currentEvent,
  onClose,
  formUrl,
  patientId,
  onSuccess,
}: Props<TVitalSignForm>) {
  const { enqueueSnackbar } = useSnackbar();

  const EventSchema = Yup.object().shape({
    chiefComplaint: Yup.string().required('Chief complaint is required'),
    weight: Yup.number()
      .typeError('Weight is required')
      .positive('Weight must be positive')
      .required('Weight is required'),
    height: Yup.number()
      .typeError('Height is required')
      .positive('Height must be positive')
      .required('Height is required'),
    temperature: Yup.number()
      .typeError('Temperature is required')
      .positive('Temperature must be positive')
      .required('Temperature is required'),
    pulse: Yup.string().required('Pulse complaint is required'),
    rr: Yup.string().required('RR complaint is required'),
    sao2: Yup.string().required('Sao2 complaint is required'),
  });

  const defaultValues: any = useMemo(
    () => ({
      weight: currentEvent?.weight || 0,
      height: currentEvent?.height || 0,
      temperature: currentEvent?.temperature || '',
      bpLeft: currentEvent?.bpLeft || '',
      bpRight: currentEvent?.bpRight || '',
      pulse: currentEvent?.pulse || '',
      rr: currentEvent?.rr || '',
      sao2: currentEvent?.sao2 || '',
      chiefComplaint: currentEvent?.chiefComplaint || '',
    }),
    [currentEvent]
  );

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    try {
      const validatedData: any = eventData;
      const id = currentEvent ? currentEvent.id : '';
      validatedData.patientId = patientId;
      validatedData.visitId = currentEvent.visitId ?? '';
      let response;
      if (id) {
        validatedData.id = id;
        // return console.log("id: ", validatedData);
        response = await handleUpdate(`${formUrl}/${id}`, validatedData);
      } else {
        response = await submitApi(formUrl, validatedData);
      }

      const { success, message } = response.data as ResponseData<any>;

      if (success) {
        reset(defaultValues);
        onClose();
        enqueueSnackbar(message, { variant: 'success' });
        onSuccess();
      } else {
        enqueueSnackbar(message, { variant: 'warning' });
      }
    } catch (e) {
      console.error('Vital sign save got error: ', e);
      enqueueSnackbar(`Vital sign save got error: ${e.message}`, { variant: 'error' });
    }
  });

  return (
    <Container>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <FormAction onClose={onClose} isSubmitting={isSubmitting}>
          <Card sx={{ p: 3 }}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(4, 1fr)',
              }}
            >
              <RHFTextField type="number" name="height" label={<Required title="Height(cm)" />} />
              <RHFTextField type="number" name="weight" label={<Required title="Weight(kg)" />} />
              <RHFTextField type="number" name="temperature" label={<Required title="Temp(℃)" />} />
              <RHFTextField type="text" name="bpLeft" label="BP Left" />
              <RHFTextField type="text" name="bpRight" label="BP Right" />
              <RHFTextField type="text" name="pulse" label={<Required title="Pulse" />} />
              <RHFTextField type="text" name="rr" label={<Required title="RR(min)" />} />
              <RHFTextField type="text" name="sao2" label={<Required title="SaO2(%)" />} />
            </Box>
            <RHFTextField
              sx={{ mt: 3 }}
              name="chiefComplaint"
              label={<Required title="Chief Complaint" />}
              multiline
              rows={4}
            />
          </Card>
        </FormAction>
      </FormProvider>
    </Container>
  );
}
