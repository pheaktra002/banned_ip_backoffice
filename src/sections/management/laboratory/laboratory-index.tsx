import React, { useState } from 'react';

import MenuItem from '@mui/material/MenuItem';

import { PATIENTS } from '../../../_mock';
import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import { endpoints } from '../../../utils/axios';
import { deleteApi } from '../../../api/api-form';
import Iconify from '../../../components/iconify';
import { useBoolean } from '../../../hooks/use-boolean';
import MyModal from '../../../components/customize/my-modal';
import ActionBtn from '../../../components/customize/action-btn';
import DatableColumnType from '../../../models/data-table-column';
import CompleteTestForm from './complete-test/complete-test-form';
import MyContainer from '../../../components/customize/my-container';
import DeleteModal from '../../../components/customize/delete-modal';
import ActionPopover from '../../../components/customize/action-popover';
import FilterHeader from '../../../components/async-data-table/filter-header';
import AsyncDataTable from '../../../components/async-data-table/async-data-table';
import { generalDoneSubmit, generalHandleError } from '../../../constants/constant-function';

const LaboratoryIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const completeForm = useBoolean();
  const PageName = 'Laboratory';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'date', // response name
      id: 'date', // table field name
      label: 'Date',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: any }) => 'Jul, 08, 2023',
    },
    {
      name: 'name', // response name
      id: 'name', // table field name
      label: 'Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'dob', // response name
      id: 'dob', // table field name
      label: 'Date of birth',
      searchable: true,
      orderable: true,
    },
    {
      name: 'requestBy', // response name
      id: 'requestBy', // table field name
      label: 'Request By',
      searchable: true,
      orderable: true,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: any }) => (
        <ActionPopover
          onEdit={() => {
            openForm.onTrue();
            setCurrentData(row);
          }}
          onDelete={() => {
            deleteForm.onTrue();
            setCurrentData(row);
          }}
        >
          <MenuItem onClick={completeForm.onTrue}>
            <Iconify icon="hugeicons:note-done" />
            Complete
          </MenuItem>
        </ActionPopover>
      ),
    },
  ];

  const doneSubmit = (fullMessage = '') => {
    generalDoneSubmit({
      setSnackBarBg,
      fullMessage,
      setRefreshPage,
      setMessage,
      setCurrentData,
      snackBar,
      currentData,
      PageName,
    });
  };
  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.doctor.delete}/${currentData.id}`);
      if (res?.success) {
        doneSubmit('Delete item success');
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }
    deleteForm.onFalse();
  };

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.management.management.idp}
        action={
          <ActionBtn
            title="New health check"
            onClick={() => {
              openForm.onTrue();
              setCurrentData(null);
            }}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.doctor.list}`}
          columns={cols}
          mockData={PATIENTS}
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal hookBoolean={completeForm} formName="Complete Test" fullScreen>
        <CompleteTestForm
          currentEvent={currentData}
          onDone={doneSubmit}
          onClose={completeForm.onFalse}
          formUrl={endpoints.doctor.store}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default LaboratoryIndex;
