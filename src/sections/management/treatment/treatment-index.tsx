import dayjs from 'dayjs';
import { useState, useEffect, useCallback } from 'react';

import { Box, Stack } from '@mui/system';
import MenuItem from "@mui/material/MenuItem";
import { Tab, Tabs, Tooltip, IconButton, ListItemText } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import useHttp from 'src/hooks/http';

import { fTime, fromDatabase } from 'src/utils/format-time';

import { propertyType } from 'src/models/data-table/search-prop';

import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import OpdForm from '../opd/form/opd-form';
import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import { deleteApi } from '../../../api/api-form';
import { TVisitListTable } from '../visits/types';
import Iconify from '../../../components/iconify';
import axios, { endpoints } from '../../../utils/axios';
import { useBoolean } from '../../../hooks/use-boolean';
import DelegateModal from "./components/delegate-modal";
import MyModal from '../../../components/customize/my-modal';
import DatableColumnType from '../../../models/data-table-column';
import MyContainer from '../../../components/customize/my-container';
import DeleteModal from '../../../components/customize/delete-modal';
import { useCampusLookup } from "../../../api/lookup/use-campus-lookup";
import ActionPopover from '../../../components/customize/action-popover';
import FilterHeader from '../../../components/async-data-table/filter-header';
import { generalDoneSubmit, generalHandleError } from '../../../constants/constant-function';

const currentDate = dayjs().format('YYYY-MM-DD');
const defaultFilterValsWaitingList: propertyType[] = [
  {
    propName: 'v.is_treated',
    value: false,
    type: 'boolean',
  },
  {
    propName: 'v.is_vital_sign',
    value: true,
    type: 'boolean',
  },
];

const defaultFilterProps: propertyType[] = [
  {
    propName: 'v.check_in_date',
    value: currentDate,
    type: 'date',
  },
];

const defaultFilterValsTreatedList: propertyType[] = [
  {
    propName: 'v.is_treated',
    value: true,
    type: 'boolean',
  },
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

// let userProfile: any = sessionStorage.getItem('profile');
// userProfile = JSON.parse(userProfile);

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const TreatmentIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const { data: doctorData, sendRequest: fetchDoctorRequest } = useHttp();
  const { searchList } = useCampusLookup();
  const [openDelegateModal, setOpenDelegateModal] = useState(false);

  const router = useRouter();
  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Treatment';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const [tab, setTab] = useState(0);


  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const dataUrl = endpoints.visit.doctors;

        await fetchDoctorRequest(dataUrl, 'GET');
      } catch (error) {
        console.error('Failed to fetch doctors', error);
      }
    };

    fetchDoctors();
  }, [fetchDoctorRequest]);

  const cols: DatableColumnType[] = [
    {
      name: 'patientName', // response name
      id: 'v.patient_name', // table field name
      label: 'Patient',
      searchable: false,
      orderable: false,
    },
    {
      name: 'age', // response name
      id: 'v.age', // table field name
      label: 'Age',
      searchable: false,
      orderable: false,
    },
    {
      name: 'patientCode', // response name
      id: 'v.patient_code', // table field name
      label: 'Patient Code',
      searchable: true,
      orderable: true,
    },
    {
      name: 'queueNumber', // response name
      id: 'v.queue_number', // table field name
      label: 'Queue Number',
      searchable: false,
      orderable: false,
    },
    {
      name: 'doctorId', // response name
      id: 'v.doctor_id', // table field name
      label: 'Doctor',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: doctorData,
      Render: ({ row }: { row: TVisitListTable }) => row.doctorName,
    },
    {
      name: 'campus', // response name
      id: 'v.campus', // table field name
      label: 'Campus',
      searchable: true,
      orderable: false,
      datatype: 'select',
      selectArray: searchList.map((item) => ({
        id: item.value,
        text: item.label,
      })),
    },
    // {
    //   name: 'reasonForVisit', // response name
    //   id: 'v.reason_for_visit', // table field name
    //   label: 'Reason For Visit',
    //   searchable: false,
    //   orderable: false,
    // },
    {
      name: 'chiefComplaint', // response name
      id: 'chief_complaint', // table field name
      label: 'Chief Complaint',
      searchable: false,
      orderable: false,
    },
    {
      name: 'reasonForVisit', // response name
      id: 'reason_for_visit', // table field name
      label: 'Reason For Visit',
      searchable: false,
      orderable: false,
    },
    {
      name: 'checkInDate', // response name
      id: 'v.check_in_date', // table field name
      label: 'Checked in',
      datatype: 'date',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: TVisitListTable }) => (
        <ListItemText
          primary={fromDatabase(row.checkInDate)}
          secondary={fTime(row.checkInDate)}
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
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TVisitListTable }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title="Management" placement="top" arrow>
            <IconButton onClick={() => handlePushToRoute(row)} size="small">
              <Iconify icon="fluent:clipboard-settings-24-regular" />
            </IconButton>
          </Tooltip>

          <ActionPopover onDelete={() => {
            deleteForm.onTrue();
            setCurrentData(row);
          }}>
            {!row.isTreated && (
              <MenuItem
                onClick={() => {
                  setOpenDelegateModal(true);
                  setCurrentData(row);
                }}
              >
                <Iconify icon="material-symbols:content-paste-go" />
                Delegate doctor
              </MenuItem>
            )}


          </ActionPopover>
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
      const res = await deleteApi(`${endpoints.doctor.delete}/${currentData.id}`);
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

  // Add handleDelegateSubmit function
  const handleDelegateSubmit = async (doctorId: string | number) => {
    try {
      // Add your API call here to update the doctor assignment
      const response = await axios.post(endpoints.visit.delegate, {
        visitId: currentData.id,
        doctorId,
      });

      if (response.data.success) {
        doneSubmit('Doctor assigned successfully');
      } else {
        handleError(response.data.message);
      }
    } catch (error) {
      handleError('Failed to assign doctor');
    }
  };
  const handlePushToRoute = useCallback(
    (row: TVisitListTable) => {
      router.push(paths.management.treatmentDetail(row.id));
    },
    [router]
  );

  const handleTabChange = (event: React.SyntheticEvent, tabValue: number) => {
    setTab(tabValue);
  };
  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.management.treatment}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tab} onChange={handleTabChange} aria-label="basic tabs example">
              <Tab label="Waiting List" {...a11yProps(0)} />
              <Tab label="Treated" {...a11yProps(1)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={tab} index={0}>
            <AsyncDataTable
              dataUrl={`${endpoints.visit.list}`}
              columns={cols}
              autoIndex
              FilterComponent={FilterHeader}
              refreshPage={refreshPage}
              orderByDef="v.created_at"
              defaultFilterProp={defaultFilterProps}
              defaultFilterVals={defaultFilterValsWaitingList}
            />
          </CustomTabPanel>
          <CustomTabPanel value={tab} index={1}>
            <AsyncDataTable
              dataUrl={`${endpoints.visit.list}`}
              columns={cols}
              autoIndex
              orderByDef="v.created_at"
              FilterComponent={FilterHeader}
              refreshPage={refreshPage}
              defaultFilterProp={defaultFilterProps}
              defaultFilterVals={defaultFilterValsTreatedList}
            />
          </CustomTabPanel>
        </Box>
      </MyContainer>

      <MyModal hookBoolean={openForm} formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}>
        <OpdForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.doctor.update}` : endpoints.doctor.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>
      <DelegateModal
        open={openDelegateModal}
        onClose={() => setOpenDelegateModal(false)}
        onSubmit={handleDelegateSubmit}
      />


      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>

  );

};

export default TreatmentIndex;
