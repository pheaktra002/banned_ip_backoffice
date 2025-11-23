import { useState } from 'react';

import { MenuItem } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import QuantityReceiveHistory from 'src/sections/laboratory/laboratory-item/components/quantity-receive-history';

import { IBgColor } from 'src/types/bg';

import MedicineForm from './form/medicine-form';
import { getMedicineCols } from './get-medicine-cols';

const MedicineIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Drug List';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const historyModal = useBoolean();
  const medicineCols = [
    {
      name: 'brandName',
      id: 'brand_name',
      label: 'Brand Name',
      searchable: true,
      orderable: false,
    },
    ...getMedicineCols(),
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
          <MenuItem
            onClick={() => {
              setCurrentData(row);
              historyModal.onTrue();
            }}
          >
            <Iconify icon="solar:history-bold" />
            Quantity Received History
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
      const res = await deleteApi(`${endpoints.medicine.delete(currentData.id)}`);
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
        path={paths.pharmacy.medicine.root}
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
          dataUrl={`${endpoints.medicine.list}`}
          columns={medicineCols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          orderByDef="brand_name"
          orderDef="asc"
        />
      </MyContainer>

      <MyModal
        width="xl"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <MedicineForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.medicine.update}` : endpoints.medicine.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <MyModal width="lg" hookBoolean={historyModal} formName={currentData?.brandName}>
        <QuantityReceiveHistory medicineId={currentData?.id} />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.brandName} />
    </>
  );
};

export default MedicineIndex;
