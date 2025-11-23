import { enqueueSnackbar } from 'notistack';
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import { Stack } from '@mui/system';
import { Tooltip, Typography, IconButton, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fTime, fromDatabase } from 'src/utils/format-time';
import { convertStringToArray } from 'src/utils/convert-string-to-arr';

import { deleteApi } from 'src/api/api-form';
import { propertyType } from 'src/models/data-table/search-prop';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IBgColor } from 'src/types/bg';

import { ListRequestTestT } from '../request-test/types';
import RequestTestForm from '../request-test/form/request-test-form';

const enum priorityTypes {
  NORMAL = 'normal',
  URGENT = 'urgent',
}

const TestValidationIndex = () => {
  // Page constants
  const PageName = 'Test Validation';
  const navigate = useNavigate();
  const router = useRouter();

  // States
  const [refreshPage, setRefreshPage] = useState(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  // Boolean hooks for UI states
  const snackBar = useBoolean(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const openMarkRecieve = useBoolean();

  const defaultFilterVal: propertyType[] = [
    {
      propName: 'status',
      value: 'COMPLETED',
      type: 'string',
    },
  ];

  // Table columns configuration
  const cols = [
    // {
    //   name: 'patientCode',
    //   id: 'patient_code',
    //   label: 'Code',
    //   searchable: false,
    //   orderable: true,
    // },
    {
      name: 'patient_name',
      id: 'patient_name',
      label: 'Patients',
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
      searchable: false,
      orderable: true,
    },
    {
      name: 'locationRequest',
      id: 'location_request',
      label: 'Location',
      searchable: false,
      orderable: true,
    },
    // {
    //   name: 'requestType',
    //   id: 'request_type',
    //   label: 'Request Type',
    //   searchable: false,
    //   orderable: true,
    // },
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
      searchable: false,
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
    // {
    //   name: 'receivedBy',
    //   id: 'received_by',
    //   label: 'Received By',
    //   searchable: false,
    //   orderable: false,
    // },
    // {
    //   name: 'status',
    //   id: 'status',
    //   label: 'Status',
    //   searchable: false,
    //   orderable: false,
    //   Render: ({ row }: { row: ListRequestTestT }) => {
    //     const { status } = row;
    //     row.allTestRequested = row.allTestRequested ?? null;
    //     if (!status) return '';
    //     return (
    //       <Label
    //         variant="soft"
    //         color={
    //           (status === RequestTestStatus.PENDING && 'warning') ||
    //           (status === RequestTestStatus.RECEIVED && 'info') ||
    //           (status === RequestTestStatus.PROCESSING && 'error') ||
    //           (status === RequestTestStatus.COMPLETED && 'success') ||
    //           'default'
    //         }
    //       >
    //         {status}
    //       </Label>
    //     );
    //   },
    // },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: ListRequestTestT }) => (
        <Stack direction="row" alignContent="center">
          <Tooltip title="Validate Results" placement="top" arrow>
            <IconButton
              color={openMarkRecieve.value ? 'inherit' : 'default'}
              onClick={() => handlePushToRoute(row)}
            >
              <Iconify icon="solar:document-add-linear" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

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

  const handlePushToRoute = useCallback(
    (row: ListRequestTestT) => {
      router.push(`${paths.laboratory.testValidation.root}/${row.id}`, row);
    },
    [router]
  );

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.laboratory.testValidation.root}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.laboratory.request.list}`}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
          defaultFilterVals={defaultFilterVal}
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

      {/* Delete Confirmation Modal */}
      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.testName} />
    </>
  );
};

export default TestValidationIndex;
