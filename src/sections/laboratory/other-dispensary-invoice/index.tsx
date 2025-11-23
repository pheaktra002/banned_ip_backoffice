import { useState } from 'react';
import { useNavigate } from 'react-router';

import { Stack } from '@mui/system';
import { Tooltip, IconButton } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { deleteApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IBgColor } from 'src/types/bg';
import { ItemType, ItemTypeValue } from 'src/types/item-type';

import { OtherDispensaryInvoiceFields } from './types';
import OtherDispensaryInvoiceForm from './form/index-form';

const OtherDispensaryInvoiceIndex = ({ medicineType }: { medicineType: ItemTypeValue }) => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName =
    medicineType === ItemType.PHARMACY
      ? 'Pharmacy Other Dispensary'
      : 'Laboratory Other Distribute';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();

  const cols: DatableColumnType[] = [
    {
      name: 'invoiceNumber',
      id: 'invoice_number',
      label: 'Invoice Number',
      searchable: true,
      orderable: true,
    },
    {
      name: 'campus',
      id: 'campus',
      label: 'Campus',
      searchable: true,
      orderable: true,
    },
    {
      name: 'dispensaryType',
      id: 'dispensary_type',
      label: 'Dispensary Type',
      searchable: true,
      orderable: true,
    },
    {
      name: 'dispensedAt',
      id: 'dispensed_at',
      label: 'Dispense At',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: OtherDispensaryInvoiceFields }) =>
        row.dispensedAt ? fromDatabase(row.dispensedAt) : 'N/A',
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: OtherDispensaryInvoiceFields }) => (
        <Stack direction="row" alignItems="center">
          <Tooltip title="Show" placement="top" arrow>
            <IconButton
              onClick={() => {
                const pathsToNavigate =
                  medicineType === ItemType.PHARMACY
                    ? paths.pharmacy.otherDispensaryInvoice.detail(row.id.toString())
                    : paths.laboratory.otherDistributeInvoice.detail(row.id.toString());
                navigate(pathsToNavigate);
              }}
            >
              <Iconify icon="solar:eye-bold" />
            </IconButton>
          </Tooltip>
          {!row.isDispensed && (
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
          )}
        </Stack>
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
      const res = await deleteApi(
        `${endpoints.medicine.otherDispensaryInvoice.store}/${currentData.id}`
      );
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
        path={
          medicineType === ItemType.PHARMACY
            ? `${paths.pharmacy.otherDispensaryInvoice.root}`
            : `${paths.laboratory.otherDistributeInvoice.root}`
        }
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
          dataUrl={`${endpoints.medicine.otherDispensaryInvoice.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          defaultFilterVals={[
            {
              propName: 'medicine_type',
              value: medicineType,
              type: 'string',
            },
          ]}
        />
      </MyContainer>
      <MyModal
        width="sm"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <OtherDispensaryInvoiceForm
          medicineType={medicineType}
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={
            currentData?.id
              ? `${endpoints.medicine.otherDispensaryInvoice.update(currentData.id)}`
              : endpoints.medicine.otherDispensaryInvoice.store
          }
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>
      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default OtherDispensaryInvoiceIndex;
