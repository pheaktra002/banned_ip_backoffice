import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { MenuItem } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { LaboratoryItemType } from './types';
import LaboratoryItemForm from './form/laboraotory-item-form';
import { getLaboratoryItemCols } from './utils/get-laboratory-item-cols';
import QuantityReceiveHistory from './components/quantity-receive-history';

const LaboratoryItemIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const [currentData, setCurrentData] = useState<LaboratoryItemType | null>(null);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const historyModal = useBoolean();
  const PageName = 'Laboratory Item List';

  const cols = [
    ...getLaboratoryItemCols(),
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
            setCurrentData(row);
            deleteForm.onTrue();
          }}
        >
          <MenuItem onClick={() => {
            setCurrentData(row);
            historyModal.onTrue();
          }}>
            <Iconify icon="solar:history-bold" />
            Quantity Receive History
          </MenuItem>
        </ActionPopover >
      ),
    },
  ];

  const handleDelete = async () => {
    try {
      if (!currentData) return;

      const res = await deleteApi(endpoints.laboratory.item.delete(currentData.id.toString()));

      enqueueSnackbar(res.message);
    } catch (error) {
      enqueueSnackbar('Error deleting record', { variant: 'error' });
    } finally {
      deleteForm.onFalse();
      setRefreshPage(!refreshPage);
    }
  };

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.laboratory.item.root}
        action={
          <ActionBtn
            title="New Laboratory Item"
            onClick={() => {
              openForm.onTrue();
              setCurrentData(null);
            }}
            sIcon="mingcute:add-line"
          />
        }
      >
        <AsyncDataTable
          dataUrl={endpoints.laboratory.item.list}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          orderByDef='item_name'
          orderDef='asc'
        />
      </MyContainer>

      <MyModal
        width='md'
        hookBoolean={openForm}
        formName="New Laboratory Item"
      >
        <LaboratoryItemForm
          currentEvent={currentData}
          onDone={() => {
            openForm.onFalse();
            setCurrentData(null);
            setRefreshPage(!refreshPage);
          }}
          onClose={openForm.onFalse}
        />
      </MyModal>

      {currentData?.id &&
        <MyModal
          width='lg'
          hookBoolean={historyModal}
          formName="Quantity Receive History"
        >
          <QuantityReceiveHistory medicineId={currentData?.id} />
        </MyModal>}

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.itemName ?? ''}
      />
    </>
  );
};

export default LaboratoryItemIndex;
