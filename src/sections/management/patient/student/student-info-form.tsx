import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { handleUpdate } from 'src/api/api-form';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

import { TPatient } from '../types';

// ----------------------------------------------------------------------

type TProps = {
  onClose: VoidFunction;
  currentData: TPatient;
};

export default function StudentInfoForm({ onClose, currentData }: TProps) {
  const { enqueueSnackbar } = useSnackbar();
  const isHidden = useBoolean();

  const updatePatientUrl = endpoints.patient.update(currentData.id);

  const EventSchema = Yup.object().shape({
    studentId: Yup.string()
      .required('Student ID is required')
      .max(15, 'Student ID must be at most 15 characters'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      studentId: '',
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    try {
      const res = await handleUpdate(updatePatientUrl, eventData);

      onClose();
      enqueueSnackbar(res.data.message, { variant: res.data.success ? 'success' : 'error' });
    } catch (error) {
      console.error(error);
      enqueueSnackbar(String(error), { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} hideSubmit={isHidden.value}>
        <RHFTextField
          name="studentId"
          label={<Required title="Student ID" />}
          inputProps={{ maxLength: 15 }}
          fullWidth
          sx={{ mt: 2 }}
        />
      </FormAction>
    </FormProvider>
  );
} 