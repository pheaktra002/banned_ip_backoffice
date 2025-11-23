import React, { useState } from 'react';

import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import SupplierForm from './form/supplier-form';
import { endpoints } from '../../../utils/axios';
import { Supplier, blankSupplier } from './type';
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

const SupplierIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Suppliers';
  const [currentData, setCurrentData] = useState<Supplier>(blankSupplier);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'name', // response name
      id: 'name', // table field name
      label: 'Supplier Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'address', // response name
      id: 'address', // table field name
      label: 'Address',
      searchable: true,
      orderable: true,
    },
    {
      name: 'contactName', // response name
      id: 'contactName', // table field name
      label: 'Contact Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'contactPhone', // response name
      id: 'contactPhone', // table field name
      label: 'Contact Phone',
      searchable: true,
      orderable: true,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: Supplier }) => (
        <ActionPopover
          onEdit={() => {
            setCurrentData(row);
            openForm.onTrue();
          }}
          onDelete={() => {
            setCurrentData(row);
            deleteForm.onTrue();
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

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.supplier.delete}/${currentData.id}`);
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
        path={paths.setup.masterList.supplier.root}
        action={
          <ActionBtn
            title={`New ${PageName}`}
            onClick={() => {
              setCurrentData(blankSupplier);
              openForm.onTrue();
            }}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.supplier.list}`}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          orderByDef="id"
          orderDef="desc"
        />
      </MyContainer>

      <MyModal hookBoolean={openForm} formName={`${currentData?.id ? 'Edit' : 'New'} ${PageName}`}>
        <SupplierForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData?.id ? `${endpoints.supplier.update}` : endpoints.supplier.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.name ?? ''}
      />
    </>
  );
};

export default SupplierIndex;
