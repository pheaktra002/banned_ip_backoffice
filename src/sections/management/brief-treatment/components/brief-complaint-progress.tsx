import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';

import Stack from '@mui/material/Stack';
import { LoadingButton } from '@mui/lab';
import { Card, Divider } from '@mui/material';
import Typography from '@mui/material/Typography';

import { endpoints } from 'src/utils/axios';

import { submitApi, handleUpdate } from 'src/api/api-form';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

// Define treatment data interface
interface TreatmentData {
  id?: string;
  progressNote?: string;
  chiefComplaint?: string;
  [key: string]: any;
}

export default function BriefComplaintProgress() {
  const { state, refreshData } = useTreatment();

  // Extract visit ID properly
  const visitId = state?.data?.visit?.id || '';

  // Extract treatment data
  const treatmentData = (state?.data?.treatment || {}) as TreatmentData;

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Extract vital signs data from state
  const patientVitalSignData = state?.data?.vitalSigns || [];

  // Find today's vital signs specifically
  const todayVitalSign = patientVitalSignData.find((vitalSign: any) => {
    const vitalSignDate = new Date(vitalSign.createdAt).toISOString().split('T')[0];
    return vitalSignDate === today;
  });

  // Only use chief complaint from today's vital sign, not from latest
  const vitalSignChiefComplaint = todayVitalSign?.chiefComplaint || '';

  // Get values from treatment data or vital signs
  const progressNoteValue = treatmentData.progressNote;
  const chiefComplaintValue = treatmentData.chiefComplaint || vitalSignChiefComplaint;

  console.log(progressNoteValue, chiefComplaintValue);

  // Initialize the form with proper default values
  const methods = useForm({
    defaultValues: {
      progressNote: progressNoteValue,
      chiefComplaint: chiefComplaintValue,
    },
    mode: 'onChange',
  });

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting, isDirty },
  } = methods;

  // Update form fields when treatment data changes
  useEffect(() => {
    setValue('progressNote', progressNoteValue, { shouldDirty: false });
    setValue('chiefComplaint', chiefComplaintValue, { shouldDirty: false });
  }, [progressNoteValue, chiefComplaintValue, setValue]);

  // Handle form submission
  const onSubmit = handleSubmit(async (data) => {
    try {
      if (!visitId) {
        enqueueSnackbar('Error: Missing visit ID', { variant: 'error' });
        return;
      }

      const treatmentId = treatmentData.id;

      const formData = {
        visitId,
        progressNote: data.progressNote || '',
        chiefComplaint: data.chiefComplaint || '',
        ...(treatmentId && { id: treatmentId }),
      };

      let response;

      if (treatmentId) {
        // Update existing treatment
        response = await handleUpdate(`${endpoints.treatment.update(treatmentId)}`, formData);
      } else {
        // Create new treatment
        response = await submitApi(endpoints.treatment.store, formData);
      }

      if (response?.data?.success) {
        enqueueSnackbar(response.data.message || 'Data saved successfully', {
          variant: 'success',
        });

        // Silently refresh data to sync with server
        refreshData();

        // Reset form dirty state
        reset(data, { keepValues: true });
      } else {
        enqueueSnackbar(response?.data?.message || 'Failed to save data', {
          variant: 'error',
        });
      }
    } catch (error: any) {
      console.error('Error saving data:', error);
      enqueueSnackbar(
        `Error: ${error?.response?.data?.message || error?.message || 'Something went wrong'}`,
        {
          variant: 'error',
        }
      );
    }
  });

  return (
    <Card sx={{ p: 3, height: 'fit-content', minHeight: '300px' }}>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3} sx={{ height: '100%' }}>
          {/* Main content area with two columns */}
          <Stack direction="row" spacing={3} sx={{ flex: 1 }}>
            {/* Chief Complaint Section */}
            <Stack spacing={2} sx={{ flex: 1 }}>
              <Typography variant="h6">Chief Complaint</Typography>
              <RHFTextField
                name="chiefComplaint"
                multiline
                rows={6}
                placeholder="Enter patient chief complaint here..."
                disabled={state.loading}
                sx={{ flex: 1 }}
              />
            </Stack>

            <Divider orientation="vertical" flexItem />

            {/* Progress Note Section */}
            <Stack spacing={2} sx={{ flex: 1 }}>
              <Typography variant="h6">Progress Note</Typography>
              <RHFTextField
                name="progressNote"
                multiline
                rows={6}
                placeholder="Enter patient progress notes here..."
                disabled={state.loading}
                sx={{ flex: 1 }}
              />
            </Stack>
          </Stack>

          {/* Save button at the bottom */}
          <Stack direction="row" justifyContent="flex-end">
            <LoadingButton
              variant="contained"
              type="submit"
              loading={isSubmitting}
              disabled={!isDirty || state.loading}
            >
              Save
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </Card>
  );
}