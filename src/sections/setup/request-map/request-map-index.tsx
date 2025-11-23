import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { Stack, Tooltip, IconButton, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import CusConfirmDialog from 'src/components/customize/cus-confirm-dialog';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { RequestMapFields } from './types';
import RequestMapForm from './form/request-map-form';

const RequestMapIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const openForm = useBoolean();
  const confirmDialog = useBoolean();
  const PageName = 'Request Map';
  const [currentData, setCurrentData] = useState<RequestMapFields | null>(null);

  const cols: DatableColumnType[] = [
    {
      name: 'url', // response name
      id: 'url', // table field name
      label: 'Url',
      searchable: true,
      orderable: true,
    },
    {
      name: 'httpMethod', // response name
      id: 'http_method', // table field name
      label: 'Http Method',
      searchable: false,
      orderable: false,
    },
    {
      name: 'configAttribute', // response name
      id: 'config_attribute', // table field name
      label: 'Roles (Config Attribute)',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: RequestMapFields }) => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(row.configAttribute?.length || 0) > 0 ? (
            row.configAttribute?.split(',').map((role: string, index: number) => (
              <Stack key={index}>
                <Label sx={{ m: 0.2 }} color="default" variant="soft">
                  {role}
                </Label>
              </Stack>
            ))
          ) : (
            <Typography variant="body2" color="text.secondary">
              No roles
            </Typography>
          )}
        </div>
      ),
    },
    {
      name: 'note', // response name
      id: 'note', // table field name
      label: 'Note',
      searchable: false,
      orderable: false,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: RequestMapFields }) => (
        <Tooltip
          title="Set Role"
          arrow
          placement="top"
        >
          <IconButton
            size="small"
            onClick={() => {
              openForm.onTrue();
              setCurrentData(row);
            }}
          >
            <Iconify
              icon='solar:settings-bold'
            />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  const handleFormDone = () => {
    setRefreshPage((prev) => !prev);
    openForm.onFalse();
    confirmDialog.onFalse();
    setCurrentData(null);
  };

  const handleSync = async () => {
    const url = endpoints.requestMap.sync;

    try {
      const { data } = await submitApi(url, null);

      enqueueSnackbar(data.message, { variant: data.success ? 'success' : 'error' });
    } catch {
      enqueueSnackbar('Failed to sync request map', { variant: 'error' });
    }

    handleFormDone();
  };


  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.setup.requestMap.root}
        action={
          <ActionBtn
            color="primary"
            title="Sync Request Map"
            onClick={confirmDialog.onTrue}
          />
        }
      >
        <AsyncDataTable
          dataUrl={`${endpoints.requestMap.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        hookBoolean={openForm}
        formName={`${currentData?.url || ''} - ${currentData?.httpMethod || ''}`}
        width="md"
      >
        <RequestMapForm
          currentEvent={currentData}
          onDone={handleFormDone}
          onClose={openForm.onFalse}
        />
      </MyModal>

      <CusConfirmDialog
        open={confirmDialog}
        onClose={confirmDialog.onFalse}
        onConfirm={handleSync}
        title="Sync Request Map"
        message="Are you sure you want to sync request map?"
      />
    </>
  );
};

export default RequestMapIndex;
