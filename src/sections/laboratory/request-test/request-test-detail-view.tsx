import { useParams } from 'react-router';

import { alpha, useTheme } from '@mui/material/styles';
import {
  Box,
  Grid,
  Card,
  Stack,
  Divider,
  Typography,
  CardContent,
  CircularProgress,
} from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import { enqueueSnackbar } from 'src/components/snackbar';
import MyContainer from 'src/components/customize/my-container';

import LaboratoryForm from './form/laboratory-form';

const RequestTestDetailView = () => {
  const theme = useTheme();
  const openForm = useBoolean();
  const PageName = 'Request Tests';
  const { id: requestMainId } = useParams();

  // Data fetching
  const {
    data: res,
    isLoading: isLoadingFormData,
    mutate,
  } = useGetSWR(`${endpoints.laboratory.request.store}/${requestMainId}`);

  const formData = res?.data;
  console.log('request detail test view form data', formData);

  const handleError = (text: string) => {
    enqueueSnackbar(text, {
      variant: 'error',
    });
  };

  const onDone = () => {
    mutate();
    enqueueSnackbar('Saved successfully', { variant: 'success' });
  };

  // Check if data is loading
  if (isLoadingFormData) {
    return (
      <MyContainer title={PageName} path={paths.laboratory.requestTest.root}>
        <Box display="flex" justifyContent="center" alignItems="center" height="300px">
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>Loading request test details...</Typography>
        </Box>
      </MyContainer>
    );
  }

  // Check if data is available
  if (!formData) {
    return (
      <MyContainer title={PageName} path={paths.laboratory.requestTest.root}>
        <Box display="flex" justifyContent="center" alignItems="center" height="300px">
          <Typography color="error">
            Unable to load request test details. Please try again.
          </Typography>
        </Box>
      </MyContainer>
    );
  }

  return (
    <MyContainer title={PageName} path={paths.laboratory.requestTest.root}>
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              mb: 3,
              boxShadow: theme.customShadows.z4,
              bgcolor: alpha(theme.palette.primary.lighter, 0.2),
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.primary.darker }}>
                Request Test Info
              </Typography>

              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Patient Code:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {formData?.patientCode || 'N/A'}
                  </Typography>
                </Stack>
                <Divider />

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Name:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {formData?.patientName || 'N/A'}
                  </Typography>
                </Stack>
                <Divider />

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Priority:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {formData?.priority || 'N/A'}
                  </Typography>
                </Stack>
                <Divider />

                {/* <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Request Type:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {formData?.requestType || 'N/A'}
                  </Typography>
                </Stack> */}
                <Divider />

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Doctor:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {formData?.requestDocName || 'N/A'}
                  </Typography>
                </Stack>
                <Divider />

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Hospital:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {formData?.hospital || 'N/A'}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={9}>
          <LaboratoryForm
            onClose={openForm.onFalse}
            onDone={onDone}
            onError={(text: string) => handleError(text)}
            currentEvent={formData}
            formUrl={endpoints.laboratory.test.list}
          />
        </Grid>
      </Grid>
    </MyContainer>
  );
};

export default RequestTestDetailView;
