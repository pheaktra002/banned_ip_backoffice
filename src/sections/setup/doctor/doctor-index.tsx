
import { useState } from 'react';

import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { DoctorFields } from './types';
import DoctorForm from "./form/doctor-form";
import { IBgColor } from "../../../types/bg";
import { paths } from "../../../routes/paths";
import { endpoints } from "../../../utils/axios";
import { deleteApi } from "../../../api/api-form";
import { useBoolean } from "../../../hooks/use-boolean";
import MyModal from "../../../components/customize/my-modal";
import ActionBtn from "../../../components/customize/action-btn";
import DatableColumnType from "../../../models/data-table-column";
import MyContainer from "../../../components/customize/my-container";
import DeleteModal from "../../../components/customize/delete-modal";
import ActionPopover from "../../../components/customize/action-popover";
import FilterHeader from "../../../components/async-data-table/filter-header";
import { generalDoneSubmit, generalHandleError } from "../../../constants/constant-function";


const DoctorIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Doctor';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'name', // response name
      id: 'name', // table field name
      label: 'Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'card', // response name
      id: 'card', // table field name
      label: 'ID Card',
      searchable: false,
      orderable: false,
    },
    {
      name: 'description', // response name
      id: 'description', // table field name
      label: 'Description',
      searchable: false,
      orderable: false,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: DoctorFields }) => <ActionPopover onEdit={() => { openForm.onTrue(); setCurrentData(row) }} onDelete={() => { deleteForm.onTrue(); setCurrentData(row) }} />
    },
  ];


  const doneSubmit = (fullMessage = '') => {
    generalDoneSubmit({ setSnackBarBg, fullMessage, setRefreshPage, setMessage, setCurrentData, snackBar, currentData, PageName })
  }

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text })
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
      <MyContainer
        title={PageName}
        path={paths.setup.doctor.root}
        action={<ActionBtn title={`New ${PageName}`} onClick={() => { openForm.onTrue(); setCurrentData(null) }} sIcon="mingcute:add-line" />}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.doctor.list}`}
          // mockData={DOCTORS}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width='sm'
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <DoctorForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData?.id ? `${endpoints.doctor.update}` : endpoints.doctor.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />

    </>
  );
};

export default DoctorIndex;
