import React, { useState } from 'react';

import ClinicForm from './form/clinic-form';
// import { HOSPITAL } from '../../../_mock';
import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import { endpoints } from '../../../utils/axios';
import { deleteApi } from '../../../api/api-form';
import { useBoolean } from '../../../hooks/use-boolean';
import MyModal from '../../../components/customize/my-modal';
import ActionBtn from '../../../components/customize/action-btn';
import DatableColumnType from '../../../models/data-table-column';
import MyContainer from '../../../components/customize/my-container';
import DeleteModal from '../../../components/customize/delete-modal';
import ActionPopover from '../../../components/customize/action-popover';
import FilterHeader from '../../../components/async-data-table/filter-header';
import AsyncDataTable from '../../../components/async-data-table/async-data-table';
import { generalDoneSubmit, generalHandleError } from '../../../constants/constant-function';

const ClinicIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Clinic';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'name', // response name
      id: 'name', // table field name
      label: 'Clinic Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'address', // response name
      id: 'address', // table field name
      label: 'Address',
      searchable: false,
      orderable: false,
    },
    {
      name: 'hospitalName',
      id: 'hospitalName',
      label: 'Hospital Name',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => <span>{row.hospitalName}</span>,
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
        />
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
  console.log('currentData', currentData);
  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.clinic.delete}/${currentData.id}`);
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
        path={paths.setup.clinic.root}
        action={
          <ActionBtn
            title={`New ${PageName}`}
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
          dataUrl={`${endpoints.clinic.list}`}
          // mockData={HOSPITAL}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal hookBoolean={openForm} formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}>
        <ClinicForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.clinic.update}` : endpoints.clinic.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default ClinicIndex;
