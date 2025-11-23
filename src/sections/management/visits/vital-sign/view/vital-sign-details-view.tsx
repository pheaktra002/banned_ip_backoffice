import { useState, useCallback } from 'react';

import { Stack } from '@mui/system';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import { Card, Tooltip, IconButton, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fTime, fromDatabase } from 'src/utils/format-time';

import { ResponseData } from 'src/auth/types';
import { useLookup } from 'src/api/lookup/use-lookup';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import { useSettingsContext } from 'src/components/settings';
import PatientInfoCard from 'src/components/customize/profile-info';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import VitalSignForm from '../vital-sign-form';
import VitalSignDetailsToolbar from '../vital-sign-details-toolbar';
import { TPatient, TVitalSignForm, TListVitalSignByPatientId } from '../../../patient/types';

// ----------------------------------------------------------------------

type Props = {
  patientId: string;
  visitId: string;
};

// ============================================================

const constActionTypes = {
  EDIT: 'EDIT',
  DELETE: 'DELETE',
  OPEN_FORM_VITAL_SIGN: 'OPEN_FORM_VITAL_SIGN',
  VITAL_SING: 'VITAL_SING',
};

// ============================================================
export default function VitalDetailsView({ patientId, visitId }: Props) {
  const settings = useSettingsContext();

  const { data } = useLookup(`${endpoints.patient.store}/${patientId}`);

  const patientData = data as ResponseData<TPatient> | undefined;
  const currentPatient = patientData?.data ?? ({} as TPatient)
  const showVitalForm = useBoolean();
  const refreshVitalSignForm = useBoolean();
  const [currentVitalSign, setCurrentVitalSign] = useState<any>(null);




  const cols: DatableColumnType[] = [
    {
      name: 'createdAt', // response name
      id: 'createdAt', // table field name
      label: 'Date',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: TListVitalSignByPatientId }) => (
        <ListItemText
          primary={fromDatabase(row.createdAt)}
          secondary={fTime(row.createdAt)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
    {
      name: 'height', // response name
      id: 'height', // table field name
      label: 'Hpt',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TListVitalSignByPatientId }) => row.height.toFixed(2),
    },
    {
      name: 'weight', // response name
      id: 'weight', // table field name
      label: 'Wpt',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TListVitalSignByPatientId }) => row.weight.toFixed(2),
    },
    {
      name: 'bmi', // response name
      id: 'bmi', // table field name
      label: 'BMI',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TListVitalSignByPatientId }) => row.bmi.toFixed(2),
    },
    {
      name: 'temperature', // response name
      id: 'temperature', // table field name
      label: 'Temp(℃)',
      searchable: false,
      orderable: false,
    },
    {
      name: 'bpLeft', // response name
      id: 'bpLeft', // table field name
      label: 'BP Left',
      searchable: false,
      orderable: false,
    },
    {
      name: 'bpRight', // response name
      id: 'bpRight', // table field name
      label: 'BP Right',
      searchable: false,
      orderable: false,
    },
    {
      name: 'pulse', // response name
      id: 'pulse', // table field name
      label: 'Pulse',
      searchable: false,
      orderable: false,
    },
    {
      name: 'rr', // response name
      id: 'rr', // table field name
      label: 'RR(/min)',
      searchable: false,
      orderable: false,
    },
    {
      name: 'sao2', // response name
      id: 'sao2', // table field name
      label: 'SaO2(%)',
      searchable: false,
      orderable: false,
    },
    {
      name: 'chiefComplaint', // response name
      id: 'chiefComplaint', // table field name
      label: 'Chief Complaint',
      searchable: false,
      orderable: false,
    },
    // {
    //   name: 'clinic', // response name
    //   id: 'clinic', // table field name
    //   label: 'Clinic',
    //   searchable: true,
    //   orderable: true,
    // },
    // {
    //   name: 'doctor', // response name
    //   id: 'doctor', // table field name
    //   label: 'Doctor',
    //   searchable: true,
    //   orderable: true,
    // },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TListVitalSignByPatientId }) => (
        <Stack direction="row" alignContent="center">
          <Tooltip title="Edit" placement="top" arrow>
            <IconButton
              color={showVitalForm.value ? 'inherit' : 'default'}
              onClick={() => {
                showVitalForm.onTrue();
                setCurrentVitalSign(row);
              }}
            >
              <Iconify icon="solar:pen-bold" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  const handleOpenFormVitalSign = useCallback(() => {
    showVitalForm.onTrue();
  }, [showVitalForm]);

  const handleMoreActions = useCallback(
    (action: string) => {
      if (action) {
        switch (action) {
          case constActionTypes.OPEN_FORM_VITAL_SIGN:
            handleOpenFormVitalSign();
            break;
          default:
            console.log('default run time.....');
        }
      }
    },
    [handleOpenFormVitalSign]
  );

  const onSuccess = useCallback(() => {
    refreshVitalSignForm.setValue((prev) => !prev);
    setCurrentVitalSign(null);
    showVitalForm.onFalse();
  }, [refreshVitalSignForm, showVitalForm]);

  return (
    <>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <VitalSignDetailsToolbar
          backLink={paths.management.management.visit}
          orderNumber={currentPatient.patientCode}
          createdAt={currentPatient.createdAt}
          handleMoreActions={handleMoreActions}
        />

        <Grid container spacing={3}>
          <Grid xs={12} md={3}>
            <PatientInfoCard patient={currentPatient} />
          </Grid>

          <Grid xs={12} md={9}>
            <Card sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
              <AsyncDataTable
                dataUrl={`${endpoints.patient.vitalSignList}/${patientId}`}
                columns={cols}
                refreshPage={refreshVitalSignForm.value}
                hideFilter
                orderDef="desc"
                orderByDef="created_at"
              />
            </Card>
          </Grid>
        </Grid>
      </Container>

      <MyModal
        width="md"
        hookBoolean={showVitalForm}
        formName={`Patient Vital Sign Form | ${currentPatient.nameEn}`}
      >
        <VitalSignForm
          currentEvent={{ ...currentVitalSign, visitId } as TVitalSignForm}
          patientId={patientId}
          onClose={() => {
            showVitalForm.onFalse();
            setCurrentVitalSign(null);
          }}
          formUrl={`${endpoints.patient.createVitalSign}`}
          onSuccess={onSuccess}
        />
      </MyModal>
    </>
  );
}
