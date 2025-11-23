import { useMemo, useState } from 'react';

import { Box, Tab, Tabs, Paper, Button, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useRequestForm } from 'src/hooks/use-request-test-form';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form';
import { useSettingsContext } from 'src/components/settings';
import FormAction from 'src/components/customize/form-action';
import { inputListType } from 'src/components/customize/input-list';

import { TPatient } from 'src/sections/management/patient/types';
import { RequestTestFormFields } from 'src/sections/laboratory/request-test/form/request-test-form-fields';

import ExternalPatientForm from './external-patient-form';
import InternalPatientSelector from './internal-patient-selector';

export default function RequestTestForm({ currentEvent, onDone, onClose, onError, formUrl }: any) {
  const settings = useSettingsContext();

  // State to control the patient selection dialog
  const patientDialogOpen = useBoolean(false);

  // State for tab selection: 0 = Internal, 1 = External
  const [patientType, setPatientType] = useState<'internal' | 'external'>('internal');

  // Set isExternalPatient in form state when patientType changes
  const handleTabChange = (_: any, val: 'internal' | 'external') => {
    setPatientType(val);
    setValue('isExternalPatient', val === 'external');
  };

  // Use our custom hook
  const {
    methods,
    listDoctor,
    listHospital,
    priorityList,
    locationList,
    // requestTypeList,
    handleFormSubmit,
    isSubmitting,
    errors,
    setValue,
    watch,
  } = useRequestForm({
    currentEvent,
    onDone,
    onError,
    formUrl,
  });

  // Watch patientId to display the selected patient info
  const patientId = watch('patientId');
  const patientName = watch('patientName');

  // Handler for adding a patient from the data table
  const handleAddPatient = (patient: TPatient) => {
    setValue('patientId', patient.id?.toString() || '');
    setValue('patientName', patient.nameEn || '');
    setValue('patientCode', patient.patientCode || '');
    patientDialogOpen.onFalse();
  };

  // Patient information fields for internal
  const patientInfoFields: inputListType[] = useMemo(
    () => [
      {
        name: 'patientId',
        label: 'Patient',
        type: 'custom',
        required: true,
        render: () => (
          <Box>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => patientDialogOpen.onTrue()}
              sx={{
                height: '56px',
                justifyContent: 'flex-start',
                textAlign: 'left',
                pl: 2,
                borderColor: errors.patientId ? 'error.main' : undefined,
              }}
            >
              {patientId && patientName ? patientName : 'Select Patient'}
            </Button>
            {errors.patientId && (
              <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1, ml: 1 }}>
                {typeof errors.patientId?.message === 'string' && errors.patientId.message}
              </Typography>
            )}
            {/* Display selected patient info if available */}
            {patientId && patientName && (
              <Typography variant="caption" sx={{ display: 'block', mt: 1, ml: 1 }}>
                Patient Code: {watch('patientCode')}
              </Typography>
            )}
          </Box>
        ),
      },
    ],
    [patientDialogOpen, patientId, patientName, watch, errors]
  );

  const cols: DatableColumnType[] = [
    {
      name: 'nameEn', // response name
      id: 'name_en', // table field name
      label: 'Name En',
      searchable: true,
      orderable: true,
    },
    {
      name: 'nameKh', // response name
      id: 'name_kh', // table field name
      label: 'Name Kh',
      searchable: true,
      orderable: true,
    },
    {
      name: 'patientCode', // response name
      id: 'patient_code', // table field name
      label: 'Patient Code',
      searchable: true,
      orderable: true,
    },
    {
      name: 'gender', // response name
      id: 'gender', // table field name
      label: 'Gender',
      searchable: false,
      orderable: false,
      datatype: 'select',
      selectArray: [
        { id: 'Female', text: 'Female' },
        { id: 'Male', text: 'Male' },
      ],
    },
    {
      name: 'dob', // response name
      id: 'dob', // table field name
      label: 'Date of birth',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: any }) => fromDatabase(row.dob),
    },
    {
      name: 'proCityName', // response name
      id: 'pro_city_name', // table field name
      label: 'Location',
      searchable: false,
      orderable: false,
    },
    {
      name: 'phone1', // response name
      id: 'phone1', // table field name
      label: 'Phone',
      searchable: false,
      orderable: false,
    },
    {
      name: 'nationality', // response name
      id: 'nationality', // table field name
      label: 'Nationality',
      searchable: false,
      orderable: false,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Actions',
      Render: ({ row }: { row: TPatient }) => (
        <Button
          size="small"
          color="primary"
          variant="outlined"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => handleAddPatient(row)}
        >
          Add
        </Button>
      ),
    },
  ];

  return (
    <FormProvider methods={methods} onSubmit={handleFormSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <Paper sx={{ p: 3, mb: 3 }}>
          {/* Patient Information Section */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main' }}
            >
              Patient Information
            </Typography>
            {/* Tabs for Internal/External */}
            <Tabs value={patientType} onChange={handleTabChange} sx={{ mb: 2 }}>
              <Tab label="Internal Patient" value="internal" />
              <Tab label="External Patient" value="external" />
            </Tabs>
            {patientType === 'internal' ? (
              <InternalPatientSelector
                patientDialogOpen={patientDialogOpen}
                patientInfoFields={patientInfoFields}
                endpoints={endpoints}
                cols={cols}
                settings={settings}
              />
            ) : (
              <ExternalPatientForm setValue={setValue} />
            )}
          </Box>

          {/* Request Details Section */}
          <Box>
            <Typography
              variant="subtitle1"
              sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main' }}
            >
              Request Details
            </Typography>
            <RequestTestFormFields
              setValue={(name: string, value: any) => setValue(name as any, value)}
              listDoctor={listDoctor}
              listHospital={listHospital}
              priorityList={priorityList}
              locationList={locationList}
              // requestTypeList={requestTypeList}
            />
          </Box>
        </Paper>
      </FormAction>
    </FormProvider>
  );
}
