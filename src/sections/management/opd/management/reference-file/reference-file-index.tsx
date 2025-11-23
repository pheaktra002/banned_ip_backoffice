import React, {useState} from 'react';

import Box from "@mui/material/Box";

import {GENERICS} from "../../../../../_mock";
import {IBgColor} from "../../../../../types/bg";
import {endpoints} from "../../../../../utils/axios";
import {deleteApi} from "../../../../../api/api-form";
import ReferenceFileForm from "./reference-file-form";
import {useBoolean} from "../../../../../hooks/use-boolean";
import MyModal from "../../../../../components/customize/my-modal";
import DatableColumnType from "../../../../../models/data-table-column";
import DeleteModal from "../../../../../components/customize/delete-modal";
import ActionPopover from "../../../../../components/customize/action-popover";
import FilterHeader from "../../../../../components/async-data-table/filter-header";
import AsyncDataTable from "../../../../../components/async-data-table/async-data-table";
import {generalDoneSubmit, generalHandleError} from "../../../../../constants/constant-function";

export default function ReferenceFileIndex() {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [ setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'File';
  const [currentData, setCurrentData] = useState<any>(null);
  const [ setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'date', // response name
      id: 'date', // table field name
      label: 'Date',
      orderable: true,
      Render: ({row}: { row: any }) => '09-12-2024'
    },
    {
      name: 'file', // response name
      id: 'file', // table field name
      label: 'File',
      orderable: true,
      Render: ({row}: { row: any }) => <a>https://mui.com/material-ui/react-stack/</a>
    },
    {
      name: 'file',
      id: 'action',
      label: '',
      Render: ({row}: { row: any }) => (
        <Box sx={{textAlign:'right'}}><ActionPopover onEdit={() => {
          openForm.onTrue();
          setCurrentData(row)
        }} onDelete={() => {
          deleteForm.onTrue();
          setCurrentData(row)
        }}/></Box>
      ),
    },
  ];


  const doneSubmit = (fullMessage = '') => {
    generalDoneSubmit({setSnackBarBg, fullMessage, setRefreshPage, setMessage, setCurrentData, snackBar, currentData, PageName})
  }
  const handleError = (text: string) => {
    generalHandleError({setMessage, setSnackBarBg, snackBar, text})
  }

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.doctor.delete}/${currentData.id}`)
      if (res?.success) {
        doneSubmit("Delete item success")
      } else {
        handleError(res?.message)
      }
    } catch (e) {
      handleError(e)
    }
    deleteForm.onFalse()
  }

  return (
    <>
      <AsyncDataTable
        dataUrl={`${endpoints.doctor.list}`}
        columns={cols}
        mockData={GENERICS}
        FilterComponent={FilterHeader}
        refreshPage={refreshPage}
        btnAction={() => {
          openForm.onTrue();
          setCurrentData(null)
        }}
        btnText={`${PageName}`}
      />

      <MyModal
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <ReferenceFileForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.doctor.update}` : endpoints.doctor.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name}/>

    </>
  );
};
