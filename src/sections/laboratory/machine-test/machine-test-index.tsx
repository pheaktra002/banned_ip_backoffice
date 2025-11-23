import { enqueueSnackbar } from 'notistack';
import { useState, useCallback } from 'react';

import { Stack } from '@mui/system';
import Chip from '@mui/material/Chip';
import { red } from '@mui/material/colors';
import { Tooltip, MenuItem, IconButton } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { submitApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import PdfViewerDialog from 'src/components/custom-dialog/pdf-dialog';
import FilterHeader from 'src/components/async-data-table/filter-header';
import CusConfirmDialog from 'src/components/customize/cus-confirm-dialog';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { fetchMachineTestPdf } from './services/machine-test-service';

const MachineTestIndex = () => {
  const [refreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const PageName = 'Machine Test';
  const pdfViewerDialog = useBoolean();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const openMigrateDialog = useBoolean();
  const openDiscardDialog = useBoolean();
  const [migrateData, setMigrateData] = useState<any>(null);

  const handleViewPdf = useCallback(
    (id: string) => {
      fetchMachineTestPdf(id, (url: string) => {
        setPdfUrl(url);
        pdfViewerDialog.onTrue();
      });
    },
    [pdfViewerDialog]
  );

  const handleMigrateData = async () => {
    try {
      const url = endpoints.laboratory.machineTest.migrate;

      console.log('Migrate Data:', migrateData);

      const { data: response } = await submitApi(url, migrateData);

      enqueueSnackbar(response.message, {
        variant: response.status ? 'success' : 'error',
      });
    } catch (error) {
      console.error('Error migrating data:', error);
      enqueueSnackbar('Failed to migrate data', { variant: 'error' });
    }

    openMigrateDialog.onFalse();
  };

  const cols: DatableColumnType[] = [
    {
      name: 'patientCode',
      id: 'patient_code',
      label: 'Patient Code',
      searchable: true,
      orderable: true,
    },
    {
      name: 'patientName',
      id: 'patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'machineName',
      id: 'machine_name',
      label: 'Machine Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'gender',
      id: 'gender',
      label: 'Gender',
      searchable: false,
      orderable: false,
    },
    {
      name: 'isFetchCompleted',
      id: 'is_fetch_completed',
      label: 'Fetch Completed',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: any }) => (
        <Chip
          label={<span style={{ fontWeight: 'bold' }}>{row.isFetchCompleted ? 'Yes' : 'No'}</span>}
          color={row.isFetchCompleted ? 'success' : 'error'}
          size="small"
          variant="soft"
          sx={{
            pointerEvents: 'none',
          }}
        />
      ),
    },
    {
      name: 'patientDbo',
      id: 'patient_dbo',
      label: 'Date of Birth',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: any }) => fromDatabase(row.patientDbo),
    },
    {
      name: 'recievedDate',
      id: 'recieved_date',
      label: 'Received Date',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: any }) => fromDatabase(row.recievedDate),
    },
    {
      name: 'resultDate',
      id: 'result_date',
      label: 'Result Date',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: any }) => fromDatabase(row.resultDate),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: any }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title="View Results" placement="top" arrow>
            <IconButton onClick={() => handleViewPdf(row.id)} size="small">
              <Iconify icon="line-md:circle-to-confirm-circle-transition" />
            </IconButton>
          </Tooltip>
          <ActionPopover>
            <MenuItem
              onClick={() => {
                openMigrateDialog.onTrue();
                setMigrateData(row);
              }}
            >
              <Iconify icon="material-symbols:swap-horizontal-circle-rounded" />
              Migrate Data
            </MenuItem>
            <MenuItem onClick={() => openDiscardDialog.onTrue()}>
              <Iconify color={red[500]} icon="material-symbols:delete-rounded" />
              Discard Data
            </MenuItem>
          </ActionPopover>
        </Stack>
      ),
    },
  ];

  return (
    <>
      <MyContainer title={PageName} path={paths.laboratory.machineTest.root} snackBar={snackBar}>
        <AsyncDataTable
          dataUrl={`${endpoints.laboratory.machineTest.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          orderByDef="id"
          orderDef="desc"
        />
      </MyContainer>

      <PdfViewerDialog
        open={pdfViewerDialog.value}
        onClose={pdfViewerDialog.onFalse}
        pdfUrl={pdfUrl}
      />

      <CusConfirmDialog
        open={openMigrateDialog}
        onClose={openMigrateDialog.onFalse}
        onConfirm={handleMigrateData}
        title="Confirm Migration"
        message="Are you sure you want to migrate this data?"
      />

      <CusConfirmDialog
        open={openDiscardDialog}
        onClose={openDiscardDialog.onFalse}
        onConfirm={() => {}}
        actionButtonLabel="Discard"
        actionButtonColor="error"
        title="Confirm Discard"
        message="Are you sure you want to discard this data?"
      />
    </>
  );
};

export default MachineTestIndex;
