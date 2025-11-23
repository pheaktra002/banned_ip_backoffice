import { useState } from 'react';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import ClassificationForm from 'src/sections/setup/classification/form/classification-form';

import { IBgColor } from 'src/types/bg';

const StockDispensaryIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Stock Dispensary Report';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'medicineName', // response name
      id: 'medicine_name', // table field name
      label: 'Medicine Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'transactionType', // response name
      id: 'transaction_type', // table field name
      label: 'Transaction Type',
      searchable: true,
      orderable: true,
    },
    {
      name: 'quantity', // response name
      id: 'quantity', // table field name
      label: 'Quantity',
      searchable: true,
      orderable: true,
    },
    {
      name: 'totalCost', // response name
      id: 'total_cost', // table field name
      label: 'Total Cost',
      searchable: true,
      orderable: true,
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
      const res = await deleteApi(`${endpoints.classification.delete}/${currentData.id}`);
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
        path={paths.pharmacy.prescription.root}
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
          dataUrl={`${endpoints.report.stockTransaction.list}`}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width="sm"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <ClassificationForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={
            currentData?.id ? `${endpoints.classification.update}` : endpoints.classification.store
          }
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default StockDispensaryIndex;
