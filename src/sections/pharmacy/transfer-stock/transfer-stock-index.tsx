import * as Yup from 'yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';

import { Stack } from '@mui/system';
import { Chip, Tooltip, MenuItem, IconButton, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { useLookup } from 'src/api/lookup/use-lookup';
import { deleteApi, submitApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import FormAction from 'src/components/customize/form-action';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import FormProvider from 'src/components/hook-form/form-provider';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IBgColor } from 'src/types/bg';

import { TransferListData } from './types';
import { handleDownloadExcel } from './hooks/handle-download-excel';

const TransferStockIndex = () => {
  const PAGE_NAME = 'Transfer List';
  const navigate = useNavigate();

  // State management
  const [message, setMessage] = useState<string>('');
  const [refreshPage, setRefreshPage] = useState(false);
  const [currentData, setCurrentData] = useState<any>(null);
  const [isDownloadingExcel, setIsDownloadingExcel] = useState<boolean>(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');

  // Boolean hooks
  const snackBar = useBoolean(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();

  // Fetch campus data
  const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
  const listCampus = Array.isArray(lookupCampus?.data) ? lookupCampus.data : [];
  const campusOptions = listCampus.map((campus) => ({
    value: String(campus.name),
    label: campus.name,
  }));

  // Form validation schema
  const EventSchema = Yup.object().shape({
    fromCampus: Yup.string().required('Please select from campus'),
    toCampus: Yup.string()
      .required('Please select to campus')
      .notOneOf([Yup.ref('fromCampus')], 'From campus and To campus cannot be the same'),
  });

  // Form setup
  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: currentData,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  // Form inputs definition
  const formInput: inputListType[] = [
    {
      name: 'fromCampus',
      label: 'From Campus',
      type: 'select',
      required: true,
      options: campusOptions,
    },
    {
      name: 'toCampus',
      label: 'To Campus',
      type: 'select',
      required: true,
      options: campusOptions,
    },
    {
      name: 'remark',
      label: 'Remark',
      type: 'text',
      required: false,
      rows: 3,
    },
  ];

  // Table columns definition
  const cols: DatableColumnType[] = [
    {
      name: 'transferNumber',
      id: 'transfer_number',
      label: 'Transfer Number',
      searchable: true,
      orderable: true,
    },
    {
      name: 'fromCampus',
      id: 'from_campus',
      label: 'From Campus',
      searchable: true,
      orderable: true,
    },
    {
      name: 'toCampus',
      id: 'to_campus',
      label: 'To Campus',
      searchable: true,
      orderable: true,
    },
    {
      name: 'isTransfered',
      id: 'is_transfered',
      label: 'Status',
      searchable: true,
      orderable: true,
      Render: ({ row }: any) =>
        row.isTransfered ? (
          <Chip
            label={
              <Typography fontWeight="bold" fontSize="small">
                Transfered
              </Typography>
            }
            color="success"
            size="small"
            variant="soft"
            sx={{
              pointerEvents: 'none',
            }}
          />
        ) : (
          <Chip
            label={
              <Typography fontWeight="bold" fontSize="small">
                Not Transfer
              </Typography>
            }
            color="error"
            size="small"
            variant="soft"
            sx={{
              pointerEvents: 'none',
            }}
          />
        ),
    },
    {
      name: 'transferAt',
      id: 'transfer_at',
      label: 'Transfer At',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: any }) => fromDatabase(row.transferAt),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TransferListData }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title={row.isTransfered ? 'View' : 'Edit'} placement="top" arrow>
            <IconButton
              size="small"
              onClick={() => {
                navigate(`${paths.pharmacy.transferStock.root}/${row.id}`);
                setCurrentData(row);
              }}
            >
              <Iconify icon={row.isTransfered ? 'hugeicons:view' : 'solar:pen-bold'} />
            </IconButton>
          </Tooltip>

          {row.isTransfered && (
            <Tooltip title="Download Excel" placement="top" arrow>
              <IconButton
                id={`download-excel-${row.id}`}
                color="primary"
                onClick={() => {
                  setIsDownloadingExcel(true);
                  handleDownloadExcel({
                    filename: `Transfer_${row.transferNumber}_${row.fromCampus}_to_${row.toCampus}.xlsx`,
                    endpoint: `${endpoints.transferStock.excel(row.id.toString())}`,
                    onDone: () => {
                      setIsDownloadingExcel(false);
                    },
                  });
                }}
                disabled={isDownloadingExcel}
              >
                <Iconify icon={isDownloadingExcel ? 'eos-icons:loading' : 'vscode-icons:file-type-excel'} />
              </IconButton>
            </Tooltip>)}

          {!row.isTransfered && (
            <ActionPopover>
              <MenuItem
                onClick={() => {
                  deleteForm.onTrue();
                  setCurrentData(row);
                }}
              >
                <Iconify sx={{ color: 'error.main' }} icon="solar:trash-bin-trash-bold" />
                Delete
              </MenuItem>
            </ActionPopover>
          )}
        </Stack>
      ),
    },
  ];

  const doneSubmit = (stockListId: string, fullMessage = '') => {
    enqueueSnackbar(fullMessage || 'Successfully created transfer list.', { variant: 'success' });
    setRefreshPage((prev) => !prev);
    openForm.onFalse();

    navigate(`${paths.pharmacy.transferStock.root}/${stockListId}`);
  };

  // Error handling
  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  // Delete handler
  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.transferStock.delete}/${currentData.id}`);
      if (res?.success) {
        generalDoneSubmit({
          setSnackBarBg,
          fullMessage: 'Deleted successfully',
          setRefreshPage,
          setMessage,
          setCurrentData,
          snackBar,
          currentData,
          PageName: PAGE_NAME,
        });
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }
    deleteForm.onFalse();
  };

  // Form submission handler
  const onSubmit = handleSubmit(async (formData: any) => {
    try {
      const payload = { ...formData };
      const res = await submitApi(endpoints.transferStock.store, payload);
      const transferId = res?.data?.data?.id;

      if (transferId) {
        doneSubmit(transferId, res?.data?.message);
      }
    } catch (error) {
      handleError(error instanceof Error ? error.message : String(error));
    }
  });

  return (
    <>
      <MyContainer
        title={PAGE_NAME}
        path={paths.pharmacy.transferStock.root}
        action={
          <ActionBtn
            title={`New ${PAGE_NAME}`}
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
          dataUrl={`${endpoints.transferStock.list}`}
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
        formName={`${currentData ? 'Edit' : 'New'} ${PAGE_NAME}`}
      >
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <FormAction onClose={openForm.onFalse} isSubmitting={isSubmitting}>
            <InputList setValue={setValue} list={formInput} />
          </FormAction>
        </FormProvider>
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default TransferStockIndex;
