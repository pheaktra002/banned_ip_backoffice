import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form';
import { useSettingsContext } from 'src/components/settings';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

// Define the props interface
interface BriefDiagnosisFormProps {
  visitId: string | number;
  onSuccess: () => void;
}

export default function BriefDiagnosisForm({ visitId, onSuccess }: BriefDiagnosisFormProps) {
  const settings = useSettingsContext();

  // Table column definitions for the diagnosis search
  const modalCols = [
    {
      name: 'diagnosisCode', // response name
      id: 'diagnosis_code', // table field name
      label: 'Diagnosis Code',
      searchable: true,
      orderable: true,
    },
    {
      name: 'diagnosisGroup', // response name
      id: 'diagnosis_group', // table field name
      label: 'Diagnosis Group',
      searchable: true,
      orderable: true,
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
            console.log('row id', row.id);
            handleAddDiagnosis(row.id);
          }}
        >
          Add
        </Button>
      ),
    },
  ];

  // Set up the validation schema
  const EventSchema = Yup.object().shape({
    diagnosisId: Yup.string(),
  });

  // Set up the form
  const methods = useForm<any>({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      diagnosisId: '',
    },
  });

  const handleAddDiagnosis = async (diagnosisId: string) => {
    try {
      if (!visitId) {
        enqueueSnackbar('Error: Missing visit ID', { variant: 'error' });
        return;
      }

      // Create submission data
      const postData = {
        visitId,
        diagnosisId,
      };

      // Start the API call
      const response = await submitApi(endpoints.treatmentDiagnosis.create, postData);

      enqueueSnackbar(response.data.message, {
        variant: response.data.success ? 'success' : 'warning',
      });

      onSuccess();
    } catch (error) {
      enqueueSnackbar(`Error: ${error.message || 'Something went wrong'}`, { variant: 'error' });
    }
  };

  return (
    <FormProvider methods={methods}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <Card>
          <AsyncDataTable
            dataUrl={`${endpoints.diagnosis.list}`}
            columns={modalCols}
            FilterComponent={FilterHeader}
            autoIndex
            refreshPage={false}
          />
        </Card>
      </Container>
    </FormProvider>
  );
}
