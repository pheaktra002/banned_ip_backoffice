import dayjs from 'dayjs';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box, Button, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { submitApi, handleUpdate } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';
import { useUserLookup } from 'src/api/lookup/use-user-lookup';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form';
import MyModal from 'src/components/customize/my-modal';
import FormAction from 'src/components/customize/form-action';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { TPatient } from 'src/sections/management/patient/types';

export default function PatientReminderForm({
  currentEvent,
  onDone,
  onClose
}: any) {

  // State to control the patient selection dialog
  const patientDialogOpen = useBoolean(false);

  const { listUser } = useUserLookup();

  // Process currentEvent to ensure reminderDateTime is a dayjs object
  const processedCurrentEvent = useMemo(() => {
    if (!currentEvent) return currentEvent;

    return {
      ...currentEvent,
      reminderDateTime: currentEvent.reminderDateTime ? dayjs(currentEvent.reminderDateTime) : null,
    };
  }, [currentEvent]);

  const EventSchema = Yup.object().shape({
    patientCode: Yup.string().required('Patient is required'),
    patientName: Yup.string().required('Patient Name is required'),
    reminderToId: Yup.number().required('Reminder To is required'),
    reminderTo: Yup.string().required('Reminder To is required'),
    reminderDateTime: Yup.date().required('Reminder Date & Time is required'),
    remark: Yup.string(),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: processedCurrentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
    setValue,
    watch,
  } = methods;

  // Watch patient fields to display the selected patient info
  const patientCode = watch('patientCode');
  const patientName = watch('patientName');
  const reminderToId = watch('reminderToId');

  // Set reminderTo when reminderToId changes
  useEffect(() => {
    if (reminderToId) {
      const selectedUser = listUser.find((user: any) => user.value === reminderToId);
      if (selectedUser) {
        setValue('reminderTo', selectedUser.label);
      }
    }
  }, [reminderToId, listUser, setValue]);

  // Handler for adding a patient from the data table
  const handleAddPatient = (patient: TPatient) => {
    setValue('patientCode', patient.patientCode || '');
    setValue('patientName', patient.nameEn || '');
    patientDialogOpen.onFalse();
  };

  // Patient selection field
  const patientSelectionField: inputListType[] = useMemo(
    () => [
      {
        name: 'patientCode',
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
                borderColor: errors.patientCode ? 'error.main' : undefined,
              }}
            >
              {patientCode && patientName ? patientName : 'Select Patient'}
            </Button>
            {errors.patientCode && (
              <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1, ml: 1 }}>
                {typeof errors.patientCode?.message === 'string' && errors.patientCode.message}
              </Typography>
            )}
            {/* Display selected patient info if available */}
            {patientCode && patientName && (
              <Typography variant="caption" sx={{ display: 'block', mt: 1, ml: 1 }}>
                Patient Code: {patientCode}
              </Typography>
            )}
          </Box>
        ),
      },
    ],
    [patientDialogOpen, patientCode, patientName, errors]
  );

  // User selection field with custom handling
  const userSelectionField: inputListType[] = useMemo(
    () => [
      {
        name: 'reminderToId',
        label: 'Reminder To',
        type: 'select',
        required: true,
        options: listUser,
      },
    ],
    [listUser]
  );

  const formInput: inputListType[] = [
    ...patientSelectionField,
    ...userSelectionField,
    {
      name: 'reminderDateTime',
      label: 'Reminder Date & Time',
      type: 'datetime',
      required: true
    },
    {
      name: 'remark',
      label: 'Remark',
      type: 'text',
      required: false,
      rows: 4
    },
  ];

  // Patient data table columns
  const patientCols: DatableColumnType[] = [
    {
      name: 'nameEn',
      id: 'name_en',
      label: 'Name En',
      searchable: true,
      orderable: true,
    },
    {
      name: 'nameKh',
      id: 'name_kh',
      label: 'Name Kh',
      searchable: true,
      orderable: true,
    },
    {
      name: 'patientCode',
      id: 'patient_code',
      label: 'Patient Code',
      searchable: true,
      orderable: false,
    },
    {
      name: 'gender',
      id: 'gender',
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
      name: 'dob',
      id: 'dob',
      label: 'Date of birth',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: any }) => fromDatabase(row.dob),
    },
    {
      name: 'proCityName',
      id: 'pro_city_name',
      label: 'Location',
      searchable: false,
      orderable: false,
    },
    {
      name: 'phone1',
      id: 'phone1',
      label: 'Phone',
      searchable: false,
      orderable: false,
    },
    {
      name: 'nationality',
      id: 'nationality',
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

  const onSubmit = handleSubmit(async (eventData) => {
    const formUrl = currentEvent?.id
      ? endpoints.patientReminder.update(currentEvent.id)
      : endpoints.patientReminder.store;

    // Convert dayjs object to ISO string for backend
    const processedData = {
      ...eventData,
      reminderDateTime: eventData.reminderDateTime ? dayjs(eventData.reminderDateTime).toISOString() : null,
    };

    let response;

    if (currentEvent?.id) {
      response = await handleUpdate(formUrl, processedData);
    } else {
      response = await submitApi(formUrl, processedData);
    }

    enqueueSnackbar(response.data.message, {
      variant: response.data.success ? 'success' : 'warning',
    });

    onDone();
  });

  return (
    <>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <FormAction
          onClose={onClose}
          isSubmitting={isSubmitting}
        >
          <InputList setValue={setValue} list={formInput} />
        </FormAction>
      </FormProvider>

      {/* Patient Selection Modal */}
      <MyModal
        hookBoolean={patientDialogOpen}
        formName="Select Patient"
        width="lg"
      >
        <AsyncDataTable
          dataUrl={`${endpoints.patient.list}`}
          columns={patientCols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={false}
        />
      </MyModal>
    </>
  );
}
