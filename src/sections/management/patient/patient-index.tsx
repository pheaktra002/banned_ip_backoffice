import { preload } from 'swr';
import { useState, useCallback } from 'react';

import { Stack } from '@mui/system';
import MenuItem from '@mui/material/MenuItem';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { fromDatabase } from 'src/utils/format-time';
import { fetcher, endpoints } from 'src/utils/axios';

import { fetchPdf } from 'src/services/fetch-pdf.service';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import PdfViewerDialog from 'src/components/custom-dialog/pdf-dialog';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { DialogCheckedInForm } from './checked-in';
import { TPatient, defaultPatient } from './types';
import StaffInfoForm from './staff/staff-info-form';
import FromStaffIdForm from './staff/from-staff-id-form';
import StudentInfoForm from './student/student-info-form';
import PatientForm from './patient-registration/patient-form';
import FromStudentIdForm from './student/from-student-id-form';
import StaffDeclarationForm from './staff/staff-declaration-form';

// ============================================================

const constActionTypes = {
  EDIT: 'EDIT',
  DELETE: 'DELETE',
  CHECKED_IN: 'CHECKED_IN',
  STAFF_INFO: 'STAFF_INFO',
  STAFF_DECLARATION: 'STAFF_DECLARATION',
  STUDENT_INFO: 'STUDENT_INFO',
  VIEW_PDF: 'VIEW_PDF',
};

// ============================================================

const PatientIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const snackBar = useBoolean(false);
  const showCheckedIn = useBoolean(false);
  const showStaffInfo = useBoolean(false);
  const showStaffDeclaration = useBoolean(false);
  const showStudentInfo = useBoolean(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Patient';
  const [selectedPatient, setSelectedPatient] = useState<TPatient>(defaultPatient);
  const showFromStudentId = useBoolean();
  const showFromStaffId = useBoolean();
  const pdfViewerDialog = useBoolean();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const cols: DatableColumnType[] = [
    {
      name: 'nameEn', // response name
      id: 'name_en', // table field name
      label: 'Name En',
      searchable: true,
      orderable: true,
    },
    {
      name: 'nameKh', // response name
      id: 'name_kh', // table field name
      label: 'Name Kh',
      searchable: true,
      orderable: true,
    },
    {
      name: 'patientCode', // response name
      id: 'patient_code', // table field name
      label: 'Patient Code',
      searchable: true,
      orderable: true,
    },
    {
      name: 'gender', // response name
      id: 'gender', // table field name
      label: 'Gender',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: [
        { id: 'Female', text: 'Female' },
        { id: 'Male', text: 'Male' },
      ],
    },
    {
      name: 'dob', // response name
      id: 'dob', // table field name
      label: 'Date of birth',
      searchable: true,
      orderable: true,
      datatype: 'date',
      Render: ({ row }: { row: TPatient }) => row.dob ? fromDatabase(row.dob) : 'N/A',
    },
    {
      name: 'proCityName', // response name
      id: 'pro_city_name', // table field name
      label: 'Current Address',
      searchable: false,
      orderable: false,
    },
    {
      name: 'phone1', // response name
      id: 'phone1', // table field name
      label: 'Phone',
      searchable: true,
      orderable: false,
    },
    {
      name: 'nationality', // response name
      id: 'nationality', // table field name
      label: 'Nationality',
      searchable: false,
      orderable: false,
    },
    {
      name: 'studentId', // response name
      id: 'student_id', // table field name
      label: 'Student ID',
      searchable: true,
      orderable: false,
    },
    {
      name: 'staffId', // response name
      id: 'staff_id', // table field name
      label: 'Staff ID',
      searchable: true,
      orderable: false,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TPatient }) => (
        <ActionPopover onEdit={() => handleMoreActions('EDIT', row)}>
          <MenuItem
            onMouseEnter={onMouseHover}
            onClick={() => {
              handleMoreActions('CHECKED_IN', row);
            }}
          >
            <Iconify icon="typcn:input-checked" />
            Checked in
          </MenuItem>
          <MenuItem
            onMouseEnter={onMouseHover}
            onClick={() => {
              handleMoreActions('STAFF_INFO', row);
            }}
          >
            <Iconify icon="mdi:information-outline" />
            Staff Info
          </MenuItem>
          <MenuItem
            onMouseEnter={onMouseHover}
            onClick={() => {
              handleMoreActions('STAFF_DECLARATION', row);
            }}
          >
            <Iconify icon="mdi:clipboard-text-outline" />
            Staff Declaration
          </MenuItem>
          <MenuItem
            onMouseEnter={onMouseHover}
            onClick={() => {
              handleMoreActions('STUDENT_INFO', row);
            }}
          >
            <Iconify icon="mdi:school-outline" />
            Student Info
          </MenuItem>
          <MenuItem onClick={() => handleMoreActions('VIEW_PDF', row)}>
            <Iconify icon="line-md:circle-to-confirm-circle-transition" />
            View PDF
          </MenuItem>
        </ActionPopover>
      ),
    },
  ];

  // Hover to prefetching data before open modal
  const onMouseHover = async () => {
    await Promise.all([
      preload(`${endpoints.hospital.lookup}`, fetcher),
      preload(`${endpoints.clinic.lookup}`, fetcher),
      preload(`${endpoints.doctor.lookup}`, fetcher),
    ]).catch((e) => {
      console.log('List api lookup got error: ', e);
    });
  };

  const refreshPatient = useCallback(() => {
    setRefreshPage((pre) => !pre);
  }, []);

  const newPatient = () => {
    setSelectedPatient(defaultPatient);
    openForm.onTrue();
  };

  const editPatients = (patient: TPatient) => {
    setSelectedPatient(patient);
    openForm.onTrue();
  };

  const handleOpenModalCheckedIn = (item: TPatient) => {
    setSelectedPatient(item);
    showCheckedIn.onTrue();
  };

  const handleOpenModalStaffInfo = (item: TPatient) => {
    setSelectedPatient(item);
    showStaffInfo.onTrue();
  };

  const handleOpenModalStaffDeclaration = (item: TPatient) => {
    setSelectedPatient(item);
    showStaffDeclaration.onTrue();
  };

  const handleOpenModalStudentInfo = (item: TPatient) => {
    setSelectedPatient(item);
    showStudentInfo.onTrue();
  };

  const handleViewPdf = useCallback(
    (endpoint: string) => {
      fetchPdf(endpoint, (url: string) => {
        setPdfUrl(url);
        pdfViewerDialog.onTrue();
      });
    },
    [pdfViewerDialog]
  );


  const handleDelete = async () => { };

  const handleMoreActions = (action: keyof typeof constActionTypes, item: TPatient) => {
    if (action && item) {
      switch (action) {
        case constActionTypes.DELETE:
          alert('handle is called...');
          break;
        case constActionTypes.CHECKED_IN:
          handleOpenModalCheckedIn(item);
          break;
        case constActionTypes.STAFF_INFO:
          handleOpenModalStaffInfo(item);
          break;
        case constActionTypes.STAFF_DECLARATION:
          handleOpenModalStaffDeclaration(item);
          break;
        case constActionTypes.STUDENT_INFO:
          handleOpenModalStudentInfo(item);
          break;
        case constActionTypes.VIEW_PDF:
          handleViewPdf(endpoints.patient.pdf(item.id));
          break;
        default:
          editPatients(item);
      }
    }
  };

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.management.management.patient}
        action={
          <Stack direction="row" spacing={1}>
            <ActionBtn
              title={`New ${PageName}`}
              color="primary"
              onClick={newPatient}
              sIcon="mingcute:add-line"
            />
            {/* <ActionBtn title="From Staff" onClick={showFromStaffId.onTrue} /> */}
            <ActionBtn title="From Student" onClick={showFromStudentId.onTrue} />
          </Stack>
        }
        snackBar={snackBar}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.patient.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      {/* Create / Edit */}
      <MyModal
        width="lg"
        hookBoolean={openForm}
        formName={`${selectedPatient.patientCode !== '' ? 'Edit' : 'New'} ${PageName}`}
      >
        <PatientForm
          onClose={openForm.onFalse}
          currentEvent={selectedPatient}
          getRefreshPatient={refreshPatient}
        />
      </MyModal>

      {/* from student id dialog */}
      <MyModal
        width="sm"
        hookBoolean={showFromStudentId}
        formName="From Student ID"
      >
        <FromStudentIdForm
          onClose={showFromStudentId.onFalse}
          onSuccess={(studentData) => {
            console.log('Received student data:', studentData);
            // Create new patient data without ID
            const newPatientData = {
              ...studentData,
              id: 0, // Set to 0 to indicate new record
              patientCode: null,
              // Use membershipType from API response, or fallback to 'Student'
              membershipType: studentData?.membershipType || 'Student',
            };
            console.log('Setting new patient data with membershipType:', newPatientData.membershipType);
            setSelectedPatient(newPatientData);
            showFromStudentId.onFalse();
            openForm.onTrue();
          }}
        />
      </MyModal>

      {/* from staff id dialog */}
      <MyModal
        width="sm"
        hookBoolean={showFromStaffId}
        formName="From Staff ID"
      >
        <FromStaffIdForm
          onClose={showFromStaffId.onFalse}
          onSuccess={(staffData) => {
            console.log('Received staff data:', staffData);
            // Create new patient data without ID
            const newPatientData: TPatient = {
              ...staffData,
              id: 0, // Set to 0 to indicate new record
              staffId: staffData.staffId,
              patientCode: null,
              // Use membershipType from API response, or fallback to 'Staff'
              membershipType: staffData?.membershipType || 'Staff',
            };
            console.log('Setting new patient data with membershipType:', newPatientData.membershipType);
            setSelectedPatient(newPatientData);
            showFromStaffId.onFalse();
            openForm.onTrue();
          }}
        />
      </MyModal>

      {/* patient checked in dialog */}
      <MyModal
        width="lg"
        hookBoolean={showCheckedIn}
        formName={`Checked In Form | ${selectedPatient.nameEn}`}
      >
        <DialogCheckedInForm onClose={showCheckedIn.onFalse} currentData={selectedPatient} />
      </MyModal>

      {/* student info dialog */}
      <MyModal
        width="sm"
        hookBoolean={showStudentInfo}
        formName="Student Info Form"
      >
        <StudentInfoForm onClose={showStudentInfo.onFalse} currentData={selectedPatient} />
      </MyModal>

      {/* staff info dialog */}
      <MyModal
        width="md"
        hookBoolean={showStaffInfo}
        formName={`Staff Info Form | ${selectedPatient.nameEn}`}
      >
        <StaffInfoForm onClose={showStaffInfo.onFalse} currentData={selectedPatient} />
      </MyModal>

      {/* staff declaration dialog */}
      <MyModal
        width="md"
        hookBoolean={showStaffDeclaration}
        formName={`Staff Declaration Form | ${selectedPatient.nameEn}`}
      >
        <StaffDeclarationForm
          onClose={showStaffDeclaration.onFalse}
          currentData={selectedPatient}
        />
      </MyModal>

      {/* Delete */}
      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={selectedPatient?.nameEn}
      />

      <PdfViewerDialog
        open={pdfViewerDialog.value}
        onClose={pdfViewerDialog.onFalse}
        pdfUrl={pdfUrl}
      />
    </>
  );
};

export default PatientIndex;
