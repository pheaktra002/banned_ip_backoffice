import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';

import { Grid } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { fetcher, endpoints } from 'src/utils/axios';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

type TProps = {
  onClose: VoidFunction;
  onSuccess?: (data: any) => void;
};

export default function FromStudentIdForm({ onClose, onSuccess }: TProps) {
  const isHidden = useBoolean();

  const EventSchema = Yup.object().shape({
    studentId: Yup.string().required('Student ID is required'),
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
      const url = endpoints.patient.fromStudentId(eventData.studentId);
      const response = await fetcher(url);

      if (response.success) {
        enqueueSnackbar(response.message, { variant: 'success' });
        if (onSuccess) {
          onSuccess(response.data);
        }
        onClose();
      } else {
        enqueueSnackbar(response.message, { variant: 'warning' });
      }
    } catch (error) {
      enqueueSnackbar(error.message, { variant: 'error' });
    }
  });
  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} hideSubmit={isHidden.value}>
        <Grid container>
          <Grid item xs={12} sx={{ p: 2 }}>
            <RHFTextField
              name="studentId"
              label={<Required title="Student ID" />}
              inputProps={{ maxLength: 15 }}
              fullWidth
            />
          </Grid>
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
