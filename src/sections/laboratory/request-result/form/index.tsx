import { useSnackbar } from 'notistack';
import React, { useMemo, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';

import { Container } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  Card,
  Table,
  Button,
  TableBody,
  DialogContent,
  DialogActions,
  TableContainer,
  DialogContentText,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

import Label from 'src/components/label';
import { TableHeadCustom } from 'src/components/table';
import MyModal from 'src/components/customize/my-modal';
import DetailsToolbar from 'src/components/toolbar-detail';
import { useSettingsContext } from 'src/components/settings';

import { ListSubResultT } from '../types';
import RequestResultForm from './request-result-form';
import { useCBCCalculations } from '../hooks/use-cbc-calculations';
import { ListRequestTestT, RequestTestStatus } from '../../request-test/types';

// =============================================
interface SubResult {
  requestId: string;
  result: string;
  isAbnormal: boolean;
  resultComment: string;
  specimenComment: string;
}

type FormValues = {
  [key: string]: SubResult;
};

// =============================================

const LaboratoryResultTable: React.FC<{
  row: [string, ListSubResultT[]][];
  currentData: ListRequestTestT;
}> = ({ row, currentData }) => {
  const settings = useSettingsContext();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const isOpen = useBoolean();

  const defaultValues = useMemo(
    () =>
      row.reduce((acc, [_, subResults]) => {
        subResults.forEach((subResult) => {
          acc[subResult.id] = {
            requestId: subResult.requestId,
            result: subResult.result || '',
            isAbnormal: subResult.isAbnormal || false,
            resultComment: subResult.resultComment || '',
            specimenComment: subResult.specimenComment || '',
          };
        });
        return acc;
      }, {} as FormValues),
    [row]
  );

  const methods = useForm<FormValues>({
    mode: 'onChange',
    defaultValues,
  });

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = methods;

  // Initialize CBC calculations at the parent level
  useCBCCalculations(row, control, setValue);

  const onSubmit = async (formData: FormValues, isCompleted: boolean = false) => {
    try {
      const processedResults = Object.entries(formData).map(([id, resultData]) => ({
        id,
        requestId: resultData.requestId,
        result: resultData.result,
        isAbnormal: resultData.isAbnormal,
        resultComment: resultData.resultComment,
        specimenComment: resultData.specimenComment,
      }));
      // Submit results
      const res = await submitApi(`${endpoints.laboratory.requestResult.store}`, processedResults);
      if (!res.data?.success) {
        enqueueSnackbar(res.data?.message || 'Submission failed', { variant: 'warning' });
        return;
      }

      // If completion is required, submit completion request
      let resCompleted;
      const currentId: string = currentData.id;
      if (currentId && isCompleted) {
        resCompleted = await submitApi(
          `${endpoints.laboratory.request.store}/${currentId}/complete`,
          {}
        );
      } else {
        resCompleted = await submitApi(
          `${endpoints.laboratory.request.store}/${currentId}/processing`,
          {}
        );
      }

      // Handle final response
      const success = resCompleted?.data?.success ?? res.data.success;
      const message = resCompleted?.data?.message ?? res.data.message;

      enqueueSnackbar(message, { variant: success ? 'success' : 'warning' });

      if (success && isCompleted) {
        router.push(paths.laboratory.requestTest.root);
      }
    } catch (e) {
      console.error('Submit result test got error:', e);
      enqueueSnackbar(e?.message || 'Something went wrong', { variant: 'error' });
    } finally {
      isOpen.onFalse();
    }
  };

  useEffect(() => {
    reset(defaultValues);
  }, [row, reset, defaultValues]);

  // Wrap submit handler with proper typing
  const handleSave = handleSubmit((data) => onSubmit(data, false));
  const handleSaveAndComplete = handleSubmit((data) => onSubmit(data, true));

  return (
    <>
      <DetailsToolbar
        backLink={paths.laboratory.requestTest.root}
        title={`Laboratory Result #${currentData.patientCode}`}
        createdAt={currentData.requestDate}
        status={
          <Label
            variant="soft"
            color={
              (currentData.status === RequestTestStatus.PENDING && 'warning') ||
              (currentData.status === RequestTestStatus.RECEIVED && 'info') ||
              (currentData.status === RequestTestStatus.PROCESSING && 'error') ||
              (currentData.status === RequestTestStatus.COMPLETED && 'success') ||
              (currentData.status === RequestTestStatus.VALIDATED && 'secondary') ||
              'default'
            }
          >
            {currentData.status}
          </Label>
        }
      />

      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <FormProvider {...methods}>
          <form onSubmit={handleSave}>
            <Card>
              <TableContainer>
                <Table>
                  <TableHeadCustom
                    headLabel={[
                      {
                        id: 'testName',
                        label: 'Test Name',
                        width: '20%',
                        fontWeight: 'bold',
                        paddingY: 1,
                      },
                      {
                        id: 'normalRange',
                        label: 'Normal Range',
                        width: '10%',
                        fontWeight: 'bold',
                        paddingY: 1,
                      },
                      {
                        id: 'unit',
                        label: 'Unit',
                        width: '15%',
                        fontWeight: 'bold',
                        paddingY: 1,
                      },
                      {
                        id: 'result',
                        label: 'Result',
                        width: '10%',
                        fontWeight: 'bold',
                        paddingY: 1,
                      },
                      {
                        id: 'isAbnormal',
                        label: 'Status',
                        width: '10%',
                        fontWeight: 'bold',
                        paddingY: 1,
                      },
                      {
                        id: 'comment',
                        label: 'Result Comment',
                        fontWeight: 'bold',
                        paddingY: 1,
                        width: '15%',
                      },
                      {
                        id: 'specimenComment',
                        label: 'Specimen Comment',
                        fontWeight: 'bold',
                        paddingY: 1,
                        width: '15%',
                      },
                    ]}
                    sx={{ borderBottom: '1px solid lightGray' }}
                  />

                  <TableBody>
                    {row.map((arrData: [string, ListSubResultT[]], index) => (
                      <RequestResultForm
                        key={index}
                        row={arrData}
                        control={control}
                        errors={errors}
                        allRows={row}
                      />
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>

            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                sx={{ mr: 1.5 }}
                onClick={() => router.push(paths.laboratory.requestTest.root)}
                variant="outlined"
                color="inherit"
              >
                Cancel
              </Button>
              <Button onClick={isOpen.onTrue} variant="contained" color="inherit">
                Save
              </Button>
            </Box>
          </form>
        </FormProvider>
      </Container>

      <MyModal width="sm" hookBoolean={isOpen} formName="Confirm Submit Result">
        <DialogContent>
          <DialogContentText>Are you sure you want to save these results?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={isOpen.onFalse} color="inherit">
            Close
          </Button>
          <LoadingButton
            loading={isSubmitting}
            onClick={handleSave}
            color="inherit"
            variant="contained"
            autoFocus
          >
            Save
          </LoadingButton>
          <LoadingButton
            loading={isSubmitting}
            onClick={handleSaveAndComplete}
            color="primary"
            variant="contained"
          >
            Save & Complete
          </LoadingButton>
        </DialogActions>
      </MyModal>
    </>
  );
};

export default LaboratoryResultTable;
