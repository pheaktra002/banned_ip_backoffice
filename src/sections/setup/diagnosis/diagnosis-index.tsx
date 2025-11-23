import { useState } from 'react';

import { DIAGNOSIS } from '../../../_mock';
import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import { endpoints } from '../../../utils/axios';
import { deleteApi } from '../../../api/api-form';
import DiagnosisForm from './form/diagnosis-form';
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

const DiagnosisIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Diagnosis';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'diagnosisCode', // response name
      id: 'diagnosis_code', // table field name
      label: 'Diagnosis Code',
      searchable: false,
      orderable: false,
    },
    {
      name: 'diagnosisName', // response name
      id: 'diagnosis_name', // table field name
      label: 'Diagnosis Name',
      searchable: true,
      orderable: false,
    },
    {
      name: 'diagnosisGroup', // response name
      id: 'diagnosis_group', // table field name
      label: 'Diagnosis Group',
      searchable: false,
      orderable: false,
    },
    {
      name: 'description', // response name
      id: 'description', // table field name
      label: 'Description',
      searchable: false,
      orderable: false,
    },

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
      const res = await deleteApi(`${endpoints.diagnosis.delete}/${currentData.id}`);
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
        path={paths.setup.masterList.diagnosis.root}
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
          dataUrl={`${endpoints.diagnosis.list}`}
          columns={cols}
          label=""
          mockData={DIAGNOSIS}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal hookBoolean={openForm} formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}>
        <DiagnosisForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.diagnosis.update}` : endpoints.diagnosis.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.diagnosisName}
      />
    </>
  );
};

export default DiagnosisIndex;
