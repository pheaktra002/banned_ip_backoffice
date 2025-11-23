
import React, { useState } from 'react';

import { RECEIPT } from "../../../_mock";
import { IBgColor } from "../../../types/bg";
import { paths } from "../../../routes/paths";
import { endpoints } from "../../../utils/axios";
import { deleteApi } from "../../../api/api-form";
import { useBoolean } from "../../../hooks/use-boolean";
import DatableColumnType from "../../../models/data-table-column";
import MyContainer from "../../../components/customize/my-container";
import DeleteModal from "../../../components/customize/delete-modal";
import ActionPopover from "../../../components/customize/action-popover";
import FilterHeader from "../../../components/async-data-table/filter-header";
import AsyncDataTable from "../../../components/async-data-table/async-data-table";
import { generalDoneSubmit, generalHandleError } from "../../../constants/constant-function";


const PaymentHistoryIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  // const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Cashier';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'date', // response name
      id: 'date', // table field name
      label: 'Date',
      searchable: true,
      orderable: true,
    },
    {
      name: 'ref', // response name
      id: 'ref', // table field name
      label: 'Ref. Number',
      searchable: true,
      orderable: true,
    },
    {
      name: 'patient', // response name
      id: 'patient', // table field name
      label: 'Patient',
      searchable: true,
      orderable: true,
    },
    {
      name: 'gender', // response name
      id: 'gender', // table field name
      label: 'Gender',
      searchable: true,
      orderable: true,
    },
    {
      name: 'contact', // response name
      id: 'contact', // table field name
      label: 'Contact',
      searchable: true,
      orderable: true,
    },
    {
      name: 'age', // response name
      id: 'age', // table field name
      label: 'Age',
      searchable: true,
      orderable: true,
    },
    {
      name: 'doctor', // response name
      id: 'doctor', // table field name
      label: 'Doctor',
      searchable: true,
      orderable: true,
    },
    {
      name: 'action',
      id: 'action',
      label: '',
      Render: ({ row }: { row: any }) => (
        <ActionPopover onDelete={() => { deleteForm.onTrue(); setCurrentData(row) }} />
      ),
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
        path={paths.cashier.invoice.root}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.doctor.list}`}
          columns={cols}
          mockData={RECEIPT}
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          autoIndex
        />
      </MyContainer>

      {/* <MyModal
        fullScreen
        hookBoolean={openForm}
        formName="Payment"
      >
        <CashierForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.doctor.update}` : endpoints.doctor.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal> */}

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />

    </>
  );
};

export default PaymentHistoryIndex;
