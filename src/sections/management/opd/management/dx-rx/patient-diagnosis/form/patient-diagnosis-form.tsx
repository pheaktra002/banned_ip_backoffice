import * as Yup from 'yup';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState, useEffect, useCallback } from 'react';

import { Container } from '@mui/system';
import { Card, Button } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form';
import { enqueueSnackbar } from 'src/components/snackbar';
import { useSettingsContext } from 'src/components/settings';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IFormSubmit } from 'src/types/form-submit';

import { TTreatmentDiagnosisForm } from '../../../soap/types';

export default function PatientDiagnosisForm({ currentEvent, onDone }: IFormSubmit) {
  const [, setDiagnoses] = useState<{ id: string; diagnosisName: string }[]>([]);
  const [refreshPage] = useState(false);
  const settings = useSettingsContext();
  const EventSchema = Yup.object().shape({
    // diagnosis: Yup.string().required('Diagnosis is required'),
  });

  const modalCols: DatableColumnType[] = [
    {
      name: 'diagnosisCode', // response name
      id: 'diagnosis_code', // table field name
      label: 'Diagnosis Code',
      searchable: false,
      orderable: false,
    },
    {
      name: 'diagnosisGroup', // response name
      id: 'diagnosis_group', // table field name
      label: 'Diagnosis Group',
      searchable: false,
      orderable: false,
    },
    {
      name: 'diagnosisName', // response name
      id: 'diagnosis_name', // table field name
      label: 'Diagnosis Name',
      searchable: true,
      orderable: true,
    },

    {
      name: 'action',
      id: 'action',
      label: 'Actions',
      Render: ({ row }: { row: any }) => (
        <Button
          size="small"
          color="primary"
          variant="outlined"
          startIcon={<Iconify icon="mingcute:add-line" />}
          sx={{ mt: 1 }}
          onClick={() => {
            setValue('diagnosisId', row.id);
            handleAdd();
          }}
        >
          Add
        </Button>
      ),
    },
  ];

  const methods = useForm<any>({
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const params = useParams();

  const { handleSubmit, setValue } = methods;

  const fetchDiagnoses = useCallback(async (sendData?: any) => {
    try {
      const postData = { ...sendData };

      const response = await submitApi(endpoints.diagnosis.list, postData);
      setDiagnoses(response.data?.data?.content || []);
    } catch (error) {
      console.error('Error fetching diagnoses:', error);
    }
  }, []);

  useEffect(() => {
    fetchDiagnoses();
  }, [fetchDiagnoses]);

  // eslint-disable-next-line react/no-unused-prop-types
  const onSubmit = async (eventData: TTreatmentDiagnosisForm) => {
    const url = endpoints.treatmentDiagnosis.create;
    if (!params.visitId) {
      enqueueSnackbar('Error: Missing visit ID', { variant: 'error' });
      return;
    }

    // Create submission data
    const postData = {
      visitId: params.visitId, // From URL params
      diagnosisId: eventData.diagnosisId, // Selected diagnosis
    };

    try {
      const response = await submitApi(url, postData);
      enqueueSnackbar(response.data.message, {
        variant: response.data.success ? 'success' : 'warning',
      });

      onDone?.();
    } catch (error) {
      enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, { variant: 'error' });
    }
  };

  const handleAdd = handleSubmit((data) => onSubmit(data));

  return (
    <FormProvider methods={methods}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <Card>
          <AsyncDataTable
            dataUrl={`${endpoints.diagnosis.list}`}
            columns={modalCols}
            label=""
            FilterComponent={FilterHeader}
            autoIndex
            refreshPage={refreshPage}
          />
        </Card>
      </Container>
    </FormProvider>
  );
}
