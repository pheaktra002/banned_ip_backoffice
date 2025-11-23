import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';
import React, { useMemo, useEffect, useCallback } from 'react';

import { LoadingButton } from '@mui/lab';
import { Box, Grid } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { submitApi, handleUpdate } from 'src/api/api-form';
import { TreatmentDTOInit } from 'src/models/treatment/treatment-dto';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

import BriefTodayVitalSign from 'src/sections/management/brief-treatment/components/brief-today-vital-sign';

import { TTreatmentForm } from './types';

export default function SoapIndex() {
  const params = useParams();
  const visitId = params.visitId?.toString() || '0';

  // Get the global treatment context
  const { state, dispatch, refreshData } = useTreatment();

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

  // Extract treatment data directly from state
  const treatmentData = state.data.treatment || TreatmentDTOInit;

  // Initialize form default values
  const defaultValues = useMemo(() => ({
    id: treatmentData.id || '',
    visitId: treatmentData.visitId || visitId,
    subjective: treatmentData.subjective || '',
    objective: treatmentData.objective || '',
    assessment: treatmentData.assessment || '',
    plan: treatmentData.plan || '',
    progressNote: treatmentData.progressNote || '',
    chiefComplaint: treatmentData.chiefComplaint || vitalSignChiefComplaint || '',
  }), [treatmentData, visitId, vitalSignChiefComplaint]);

  // Initialize form with react-hook-form
  const methods = useForm<TTreatmentForm>({
    defaultValues,
    mode: 'onChange',
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
    setValue,
  } = methods;

  // Update form when treatment data changes
  useEffect(() => {
    const updatedValues = {
      id: treatmentData.id || '',
      visitId: treatmentData.visitId || visitId,
      subjective: treatmentData.subjective || '',
      objective: treatmentData.objective || '',
      assessment: treatmentData.assessment || '',
      plan: treatmentData.plan || '',
      progressNote: treatmentData.progressNote || '',
      chiefComplaint: treatmentData.chiefComplaint || vitalSignChiefComplaint || '',
    };
    reset(updatedValues);
  }, [treatmentData, visitId, vitalSignChiefComplaint, reset]);

  // Update chief complaint when vital signs data changes
  useEffect(() => {
    if (!treatmentData.chiefComplaint && vitalSignChiefComplaint) {
      setValue('chiefComplaint', vitalSignChiefComplaint, { shouldDirty: false });
    }
  }, [vitalSignChiefComplaint, setValue, treatmentData.chiefComplaint]);

  // Form submission handler
  const onSubmit = useCallback(
    async (formData: TTreatmentForm) => {
      try {
        dispatch({ type: 'SET_SOAP_SUBMITTING', payload: true });

        const treatmentId = treatmentData.id;
        console.log('Treatment ID check:', { treatmentId, formDataId: formData.id });

        let response;

        if (treatmentId && treatmentId !== '' && treatmentId !== '0') {
          const url = `${endpoints.treatment.update(treatmentId.toString())}`;
          response = await handleUpdate(url, formData);
        } else {
          response = await submitApi(endpoints.treatment.store, formData);
        }

        enqueueSnackbar(response.data.message, {
          variant: response.data.success ? 'success' : 'warning',
        });

        if (response.data.success) {
          // Update global state with success response
          dispatch({ type: 'SOAP_SUBMIT_SUCCESS', payload: response.data });

          // Refresh data to sync with server
          refreshData();
        }
      } catch (error) {
        enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, {
          variant: 'error',
        });
      } finally {
        dispatch({ type: 'SET_SOAP_SUBMITTING', payload: false });
      }
    },
    [dispatch, refreshData, treatmentData.id]
  );

  return (
    <Box sx={{ width: '100%', typography: 'body1', pb: 0 }}>
      <BriefTodayVitalSign />
      <Box sx={{ mt: 3 }} />
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <RHFTextField
              label="Chief Complaint"
              name="chiefComplaint"
              multiline
              rows={6}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <RHFTextField
              label="Progress Note"
              name="progressNote"
              multiline
              rows={6}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <RHFTextField
              label="Subjective"
              name="subjective"
              multiline
              rows={6}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <RHFTextField
              label="Objective"
              name="objective"
              multiline
              rows={6}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <RHFTextField
              label="Assessment"
              name="assessment"
              multiline
              rows={6}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <RHFTextField
              label="Plan"
              name="plan"
              multiline
              rows={6}
              fullWidth
            />
          </Grid>
        </Grid>

        <Box sx={{ textAlign: 'right', mt: 3 }}>
          <LoadingButton variant="contained" type="submit" loading={isSubmitting}>
            Save Changes
          </LoadingButton>
        </Box>
      </FormProvider>
    </Box>
  );
}
