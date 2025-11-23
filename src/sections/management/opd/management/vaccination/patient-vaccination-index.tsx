import React, {useState} from 'react';

import Box from "@mui/material/Box";

import {GENERALS} from "../../../../../_mock";
import {IBgColor} from "../../../../../types/bg";
import {endpoints} from "../../../../../utils/axios";
import {deleteApi} from "../../../../../api/api-form";
import {useBoolean} from "../../../../../hooks/use-boolean";
import PatientVaccinationForm from "./patient-vaccination-form";
import MyModal from "../../../../../components/customize/my-modal";
import DatableColumnType from "../../../../../models/data-table-column";
import DeleteModal from "../../../../../components/customize/delete-modal";
import ActionPopover from "../../../../../components/customize/action-popover";
import FilterHeader from "../../../../../components/async-data-table/filter-header";
import AsyncDataTable from "../../../../../components/async-data-table/async-data-table";
import {generalDoneSubmit, generalHandleError} from "../../../../../constants/constant-function";

export default function PatientVaccinationIndex() {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [ setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Vaccination';
  const [currentData, setCurrentData] = useState<any>(null);
  const [ setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'date', // response name
      id: 'date', // table field name
      label: 'Date',
      orderable: true,
    },
    {
      name: 'name', // response name
      id: 'name', // table field name
      label: 'Vaccine',
      orderable: true,
    },
    {
      name: 'action',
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
        mockData={GENERALS}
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
        <PatientVaccinationForm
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
