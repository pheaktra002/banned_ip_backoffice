import { useState, useCallback } from 'react';

import MenuItem from '@mui/material/MenuItem';

import { useRouter } from 'src/routes/hooks';

import { PATIENTS } from 'src/_mock';

import MyModal from 'src/components/customize/my-modal';
import MyContainer from 'src/components/customize/my-container';
import DeleteModal from 'src/components/customize/delete-modal';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import OpdForm from './form/opd-form';
import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import { endpoints } from '../../../utils/axios';
import { deleteApi } from '../../../api/api-form';
import Iconify from '../../../components/iconify';
import { TVisitListTable } from '../visits/types';
import { useBoolean } from '../../../hooks/use-boolean';
import DatableColumnType from '../../../models/data-table-column';
import ActionPopover from '../../../components/customize/action-popover';
import { generalDoneSubmit, generalHandleError } from '../../../constants/constant-function';

const OdpIndex = () => {
  const router = useRouter();

  const [refreshPage, setRefreshPage] = useState(false);
  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'OPD';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'name', // response name
      id: 'patient', // table field name
      label: 'patient',
      searchable: true,
      orderable: true,
    },
    {
      name: 'code', // response name
      id: 'code', // table field name
      label: 'Code',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: TVisitListTable }) => `PTN000${row.id}`,
    },
    {
      name: 'gender', // response name
      id: 'gender', // table field name
      label: 'Gender',
      searchable: true,
      orderable: true,
    },
    {
      name: 'dob', // response name
      id: 'dob', // table field name
      label: 'Date of birth',
      searchable: true,
      orderable: true,
    },
    {
      name: 'location', // response name
      id: 'location', // table field name
      label: 'Location',
      searchable: true,
      orderable: true,
    },
    {
      name: 'action',
      id: 'action',
      label: '',
      Render: ({ row }: { row: TVisitListTable }) => (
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
          <MenuItem onClick={() => handlePushToRoute(row)}>
            <Iconify icon="fluent:clipboard-settings-24-regular" />
            Management 123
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

  const handlePushToRoute = useCallback(
    (row: TVisitListTable) => {
      // console.log('row: ', row);
      router.push(paths.management.treatmentDetail(row.patientId));
    },
    [router]
  );

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.management.management.odp}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.visit.list}`}
          columns={cols}
          autoIndex
          mockData={PATIENTS}
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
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

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default OdpIndex;
