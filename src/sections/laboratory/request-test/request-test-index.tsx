import dayjs from "dayjs";
import { preload } from 'swr';
import { useSnackbar } from 'notistack';
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import { Stack } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import {
  Chip,
  Button,
  Tooltip,
  Typography,
  IconButton,
  ListItemText,
  DialogActions,
  DialogContent,
  DialogContentText,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { fTime, fromDatabase } from 'src/utils/format-time';
import axiosInstance, { fetcher, endpoints } from 'src/utils/axios';
import { convertStringToArray } from 'src/utils/convert-string-to-arr';

import { deleteApi, submitApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import PdfViewerDialog from 'src/components/custom-dialog/pdf-dialog';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IBgColor } from 'src/types/bg';

import RequestTestForm from './form/request-test-form';
import UnvalidateDialog from './form/un-validate-form';
import { ListRequestTestT, RequestTestStatus } from './types';
import { propertyType } from "../../../models/data-table/search-prop";

// ============================================================

const constActionTypes = {
  EDIT: 'EDIT',
  DELETE: 'DELETE',
  RECEIVED: 'RECEIVED',
  PROCESSING: 'PROCESSING',
  INPUT_RESULT: 'INPUT_RESULT',
  COMPLETED: 'COMPLETED',
  VALIDATED: 'VALIDATED',
  DOWNLOAD_EXCEL: 'DOWNLOAD_EXCEL',
};

const enum priorityTypes {
  NORMAL = 'normal',
  URGENT = 'urgent',
}

// ============================================================

const RequestTestIndex = () => {
  const PageName = 'Laboratory Request Test';
  const navigate = useNavigate();
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();

  // States
  const [refreshPage, setRefreshPage] = useState(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const [currentRequestId, setCurrentRequestId] = useState<string | null>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<ListRequestTestT | null>(null);

  // Boolean hooks for UI states
  const snackBar = useBoolean(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const openMarkReceived = useBoolean();
  const openMarkUnvalidate = useBoolean();
  const pdfViewerDialog = useBoolean();
  const isLoading = useBoolean();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isDownloadingExcel, setIsDownloadingExcel] = useState<string | null>(null);

  const currentDate = dayjs().format('YYYY-MM-DD');
  const defaultFilterProps: propertyType[] = [
    {
      propName: 'request_date',
      value: currentDate,
      type: 'date',
    },
  ];

  // Table columns configuration
  const cols: DatableColumnType[] = [
    {
      name: 'patientCode',
      id: 'patient_code',
      label: 'Patient Code',
      searchable: true,
      orderable: false,
      visible: false
    },
    {
      name: 'patient_name',
      id: 'patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: ListRequestTestT }) => (
        <ListItemText
          primary={row.patientName || row.externalPatientName}
          secondary={row.patientCode}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
    {
      name: 'isExternalPatient',
      id: 'is_external_patient',
      label: 'Patient Type',
      Render: ({ row }: { row: ListRequestTestT }) => (
        <Chip
          label={
            <span style={{ fontWeight: 'bold' }}>
              {row.isExternalPatient ? 'External' : 'Internal'}
            </span>
          }
          color={row.isExternalPatient ? 'error' : 'success'}
          size="small"
          variant="soft"
          sx={{
            pointerEvents: 'none',
          }}
        />
      ),
    },
    {
      name: 'priority',
      id: 'priority',
      label: 'Priority',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: ListRequestTestT }) => {
        let priorityValue = row.priority;
        if (priorityValue) {
          priorityValue = priorityValue.toLocaleLowerCase();
          switch (priorityValue) {
            case priorityTypes.URGENT:
              return (
                <Typography color="error" variant="body2">
                  {priorityValue}
                </Typography>
              );
            default:
              return (
                <Typography color="default" variant="body2">
                  {priorityValue}
                </Typography>
              );
          }
        }
        return '';
      },
    },
    {
      name: 'requestDocName',
      id: 'request_doc_name',
      label: 'Doctor',
      searchable: true,
      orderable: true,
    },
    {
      name: 'locationRequest',
      id: 'location_request',
      label: 'Location',
      searchable: false,
      orderable: true,
    },
    {
      name: 'requestType',
      id: 'request_type',
      label: 'Request Type',
      searchable: false,
      orderable: true,
    },
    {
      name: 'hospitalName',
      id: 'hospital_name',
      label: 'Hospital',
      searchable: false,
      orderable: true,
    },
    {
      name: 'allTestRequested',
      id: 'all_test_requested',
      label: 'Tests Requested',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: ListRequestTestT }) => {
        const strList = row.allTestRequested ?? '';
        const arrList = convertStringToArray(strList);
        if (!arrList.length)
          return (
            <Typography color="error" variant="body2">
              N/A
            </Typography>
          );
        return arrList.map((item) => (
          <Stack display="contents">
            <Label sx={{ m: 0.2 }} color="default" variant="soft">
              {item}
            </Label>
          </Stack>
        ));
      },
    },
    {
      name: 'requestDate',
      id: 'request_date',
      label: 'Request Date',
      searchable: true,
      datatype: 'date',
      orderable: true,
      Render: ({ row }: { row: ListRequestTestT }) => (
        <ListItemText
          primary={fromDatabase(row.requestDate)}
          secondary={fTime(row.requestDate)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },

    {
      name: 'status',
      id: 'status',
      label: 'Status',
      searchable: true,
      orderable: false,
      datatype: 'select',
      selectArray: [
        { id: RequestTestStatus.PENDING, text: RequestTestStatus.PENDING },
        { id: RequestTestStatus.RECEIVED, text: RequestTestStatus.RECEIVED },
        { id: RequestTestStatus.COMPLETED, text: RequestTestStatus.COMPLETED },
        { id: RequestTestStatus.PROCESSING, text: RequestTestStatus.PROCESSING },
        { id: RequestTestStatus.VALIDATED, text: RequestTestStatus.VALIDATED },
      ],
      Render: ({ row }: { row: ListRequestTestT }) => {
        const { status } = row;
        row.allTestRequested = row.allTestRequested ?? null;
        if (!status) return '';
        return (
          <Label
            variant="soft"
            color={
              (status === RequestTestStatus.PENDING && 'warning') ||
              (status === RequestTestStatus.RECEIVED && 'info') ||
              (status === RequestTestStatus.PROCESSING && 'error') ||
              (status === RequestTestStatus.COMPLETED && 'success') ||
              (status === RequestTestStatus.VALIDATED && 'secondary') ||
              'default'
            }
          >
            {status}
          </Label>
        );
      },
    },
    {
      name: 'action',
      id: 'action',
      label: 'Actions',
      Render: ({ row }: { row: ListRequestTestT }) => {
        const tmpComponent = componentChangeStatus(row);

        let actionComponent;

        switch (row.status) {
          case RequestTestStatus.VALIDATED:
            actionComponent = (
              <Stack direction="row" alignItems="center">
                <Tooltip title="Download Excel" placement="top" arrow>
                  <IconButton
                    color="primary"
                    onClick={() => handleMoreAction(row, 'DOWNLOAD_EXCEL')}
                    disabled={isDownloadingExcel === row.id}
                  >
                    <Iconify icon={isDownloadingExcel === row.id ? "eos-icons:loading" : "vscode-icons:file-type-excel"} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Un-Validated" placement="top" arrow>
                  <IconButton
                    color={openMarkUnvalidate.value ? 'inherit' : 'default'}
                    onClick={() => {
                      setCurrentRequestId(row.id);
                      openMarkUnvalidate.onTrue();
                    }}
                    onMouseOver={() => onMouseHover(row)}
                  >
                    <Iconify icon="bx:reset" />
                  </IconButton>
                </Tooltip>
                <ActionPopover onDelete={() => handleMoreAction(row, 'DELETE')} />
              </Stack>
            );
            break;
          case RequestTestStatus.PENDING:
          case RequestTestStatus.RECEIVED:
            actionComponent = (
              <ActionPopover
                onEdit={() => handleMoreAction(row, 'EDIT')}
                onDelete={() => handleMoreAction(row, 'DELETE')}
              />
            );
            break;
          default:
            actionComponent = <ActionPopover onDelete={() => handleMoreAction(row, 'DELETE')} />;
        }

        return (
          <Stack direction="row" alignItems="center">
            {tmpComponent || ''}
            {actionComponent}
          </Stack>
        );
      },
    },
  ];

  const handlePushToRoute = useCallback(
    (row: any) => {
      router.push(`${paths.laboratory.requestResult.root}/${row.id}`, row);
    },
    [router]
  );

  const handleMarkAsUnvalidate = async (reason: string) => {
    if (!currentRequestId) return;

    try {
      const url = endpoints.laboratory.request.markUnvalidate(currentRequestId);

      const { data: response } = await submitApi(url, { reason });

      enqueueSnackbar(response.message, {
        variant: response.status ? 'success' : 'error',
      });
    } catch (error) {
      console.error('Error marking as unvalidated:', error);
      enqueueSnackbar('Failed to mark as unvalidated', { variant: 'error' });
    }

    setRefreshPage(!refreshPage);
  };

  // Hover to prefetching data before open modal
  const onMouseHover = async (row: ListRequestTestT) => {
    try {
      if (
        row.status === RequestTestStatus.RECEIVED ||
        row.status === RequestTestStatus.PROCESSING
      ) {
        await preload(`${endpoints.laboratory.requestResult.store}/${row.id}`, fetcher);
      }
      // switch(row.status){
      //   case RequestTestStatus.PENDING:
      //     await preload(`${endpoints.laboratory.requestResult.store}/${id}`, fetcher);
      //   default:
      //     await preload(`${endpoints.laboratory.requestResult.store}/${row.id}`, fetcher);
      // }
    } catch (e) {
      console.error('Pre fetching got error:', e);
    }
  };

  const componentChangeStatus = (row: ListRequestTestT) => {
    const { status } = row;

    const customButton = (title: string, action: keyof typeof constActionTypes) => (
      <Tooltip title={title} placement="top" arrow>
        <IconButton
          color={openMarkReceived.value ? 'inherit' : 'default'}
          onClick={() => handleMoreAction(row, action)}
          onMouseOver={() => onMouseHover(row)}
        >
          <Iconify
            icon={
              (status === RequestTestStatus.PENDING && 'material-symbols:pending-actions') ||
              (status === RequestTestStatus.RECEIVED && 'pajamas:doc-new') ||
              (status === RequestTestStatus.PROCESSING && 'line-md:uploading-loop') ||
              (status === RequestTestStatus.COMPLETED &&
                'line-md:circle-to-confirm-circle-transition') ||
              (status === RequestTestStatus.VALIDATED && 'hugeicons:file-view') ||
              'default'
            }
          />
        </IconButton>
      </Tooltip>
    );

    if (status) {
      switch (status) {
        case RequestTestStatus.COMPLETED:
          return (
            <Stack direction="row" alignItems="center">
              {customButton('View Results', 'COMPLETED')}
              <Tooltip title="Download Excel" placement="top" arrow>
                <IconButton
                  color="primary"
                  onClick={() => handleMoreAction(row, 'DOWNLOAD_EXCEL')}
                  disabled={isDownloadingExcel === row.id}
                  onMouseOver={() => onMouseHover(row)}
                >
                  <Iconify icon={isDownloadingExcel === row.id ? "eos-icons:loading" : "vscode-icons:file-type-excel"} />
                </IconButton>
              </Tooltip>
            </Stack>
          );
        case RequestTestStatus.VALIDATED:
          return customButton('View Results', 'VALIDATED');
        case RequestTestStatus.RECEIVED:
          return customButton('Enter Results', 'INPUT_RESULT');
        case RequestTestStatus.PROCESSING:
          return customButton('Edit Results', 'INPUT_RESULT');
        default:
          return customButton('Confirm Received', 'RECEIVED');
      }
    }
    return null;
  };

  const markAsReceive = useCallback(async () => {
    if (!selectedRequestId?.id) return;

    isLoading.onTrue();
    const url = endpoints.laboratory.request.markReceive(selectedRequestId.id);

    try {
      const response = await submitApi(url, null);

      enqueueSnackbar(response.data.message, {
        variant: response.data.success ? 'success' : 'error',
      });

      if (response.data.success) {
        setRefreshPage(true);
      }
    } catch (error) {
      enqueueSnackbar(`Error: ${error?.message || 'Something went wrong'}`, { variant: 'error' });
    } finally {
      isLoading.onFalse();
      openMarkReceived.onFalse();
      setSelectedRequestId(null);
    }
  }, [enqueueSnackbar, isLoading, openMarkReceived, selectedRequestId]);

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.laboratory.request.delete}/${currentData.id}`);
      if (res?.success) {
        generalDoneSubmit({
          setSnackBarBg,
          fullMessage: 'Deleted successfully',
          setRefreshPage,
          setMessage,
          setCurrentData,
          snackBar,
          currentData,
          PageName,
        });
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }
    deleteForm.onFalse();
  };

  const handleViewPdf = useCallback(
    async (id: string) => {
      try {
        const response = await axiosInstance.get(
          `${endpoints.laboratory.requestResult.store}/${id}/pdf`,
          {
            responseType: 'blob',
            headers: {
              // Accept both PDF and JSON responses
              Accept: 'application/pdf, application/json',
            },
          }
        );

        // Check actual content type of the response
        const contentType = response.headers['content-type'];

        if (contentType && contentType.includes('application/pdf')) {
          // It's a PDF - create blob URL and show it
          const url = URL.createObjectURL(response.data);
          setPdfUrl(url);
          pdfViewerDialog.onTrue();
        } else if (contentType && contentType.includes('application/json')) {
          // It's JSON - probably an error message
          const blob = response.data;
          const text = await blob.text();

          try {
            const errorData = JSON.parse(text);
            enqueueSnackbar(errorData.message || 'Failed to load PDF', { variant: 'error' });
          } catch (parseError) {
            enqueueSnackbar('Error processing response', { variant: 'error' });
          }
        } else {
          // Unknown content type
          enqueueSnackbar('Received unexpected response format', { variant: 'error' });
        }
      } catch (error) {
        console.error('PDF fetch error:', error);
        enqueueSnackbar('Failed to load PDF', { variant: 'error' });
      }
    },
    [enqueueSnackbar, pdfViewerDialog]
  );

  const handleDownloadExcel = useCallback(
    async (id: string, patientName: string) => {
      setIsDownloadingExcel(id);
      try {
        const response = await axiosInstance.get(endpoints.laboratory.requestResult.excel(id), {
          responseType: 'blob',
          headers: {
            Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/json',
          },
        });

        // Check actual content type of the response
        const contentType = response.headers['content-type'];

        if (contentType && contentType.includes('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
          // It's an Excel file - download it
          const blob = new Blob([response.data], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          });

          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;

          // Extract filename from Content-Disposition header or create default
          const contentDisposition = response.headers['content-disposition'];
          let filename = `lab_report_${id}.xlsx`;

          if (contentDisposition) {
            const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
            if (filenameMatch && filenameMatch[1]) {
              filename = filenameMatch[1].replace(/['"]/g, '');
            }
          } else {
            // Create a descriptive filename
            const sanitizedPatientName = patientName.replace(/[^a-zA-Z0-9]/g, '_');
            filename = `lab_report_${sanitizedPatientName}_${id}.xlsx`;
          }

          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          enqueueSnackbar('Excel file downloaded successfully', { variant: 'success' });
        } else if (contentType && contentType.includes('application/json')) {
          // It's JSON - probably an error message
          const blob = response.data;
          const text = await blob.text();

          try {
            const errorData = JSON.parse(text);
            enqueueSnackbar(errorData.message || 'Failed to download Excel file', { variant: 'error' });
          } catch (parseError) {
            enqueueSnackbar('Error processing response', { variant: 'error' });
          }
        } else {
          // Unknown content type
          enqueueSnackbar('Received unexpected response format', { variant: 'error' });
        }
      } catch (error) {
        console.error('Excel download error:', error);
        enqueueSnackbar('Failed to download Excel file', { variant: 'error' });
      } finally {
        setIsDownloadingExcel(null);
      }
    },
    [enqueueSnackbar]
  );

  const onDone = (fullMessage: string, id: string) => {
    console.log('created id', id);
    enqueueSnackbar(fullMessage || 'Successfully created', { variant: 'success' });
    setRefreshPage(true);

    if (id) {
      navigate(`${paths.laboratory.requestTest.root}/${id}`);
    } else {
      console.error('No ID returned from API');
    }
  };

  const handleMoreAction = useCallback(
    (row: ListRequestTestT, actions: keyof typeof constActionTypes) => {
      switch (actions) {
        case constActionTypes.EDIT:
          navigate(`${paths.laboratory.requestTest.root}/${row.id}`);
          setCurrentData(row);
          break;
        case constActionTypes.RECEIVED:
          setSelectedRequestId(row);
          openMarkReceived.onTrue();
          break;
        case constActionTypes.INPUT_RESULT:
          handlePushToRoute(row);
          break;
        case constActionTypes.COMPLETED:
          handleViewPdf(row.id);
          break;
        case constActionTypes.VALIDATED:
          handleViewPdf(row.id);
          break;
        case constActionTypes.DOWNLOAD_EXCEL:
          handleDownloadExcel(row.id, row.patientName || row.externalPatientName || 'Unknown');
          break;
        default:
          deleteForm.onTrue();
          setCurrentData(row);
      }
    },
    [deleteForm, handleDownloadExcel, handlePushToRoute, handleViewPdf, navigate, openMarkReceived]
  );

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.laboratory.requestTest.root}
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
          dataUrl={`${endpoints.laboratory.request.list}`}
          columns={cols}
          autoIndex
          label=""
          defaultFilterProp={defaultFilterProps}
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      {/* New/Edit Test Request Modal */}
      <MyModal
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} request test`}
        width="lg"
      >
        <RequestTestForm
          currentEvent={currentData}
          onClose={openForm.onFalse}
          onDone={onDone}
          formUrl={endpoints.laboratory.request.store}
        />
      </MyModal>

      {/* Mark as Received Modal */}
      <MyModal width="sm" hookBoolean={openMarkReceived} formName="Confirm Receiving">
        <DialogContent>
          <DialogContentText>
            {selectedRequestId?.allTestRequested ? (
              <>
                Are you sure you want to mark this test request as received? This action cannot be
                undone.
              </>
            ) : (
              <>You need to select at least one test request!</>
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={openMarkReceived.onFalse} color="inherit">
            Cancel
          </Button>
          <LoadingButton
            disabled={!selectedRequestId?.allTestRequested}
            onClick={markAsReceive}
            color="primary"
            autoFocus
            variant="contained"
            loading={isLoading.value}
          >
            Confirm
          </LoadingButton>
        </DialogActions>
      </MyModal>

      {/* Delete Confirmation Modal */}
      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.testName} />

      <PdfViewerDialog
        open={pdfViewerDialog.value}
        onClose={pdfViewerDialog.onFalse}
        pdfUrl={pdfUrl}
      />

      <UnvalidateDialog
        open={openMarkUnvalidate.value}
        onClose={openMarkUnvalidate.onFalse}
        onSubmit={handleMarkAsUnvalidate}
      />
    </>
  );
};

export default RequestTestIndex;
