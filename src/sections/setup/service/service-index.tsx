import { useState } from 'react';

import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import ServiceForm from './form/service-form';
import { endpoints } from '../../../utils/axios';
import { deleteApi } from '../../../api/api-form';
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

const ServiceIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Service';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'code', // response name
      id: 'code', // table field name
      label: 'Service Code',
      searchable: false,
      orderable: false,
    },
    {
      name: 'serviceName', // response name
      id: 'service_name', // table field name
      label: 'Service Name',
      searchable: true,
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
      const res = await deleteApi(`${endpoints.service.delete}/${currentData.id}`);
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
        path={paths.setup.service.root}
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
          dataUrl={`${endpoints.service.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal hookBoolean={openForm} formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}>
        <ServiceForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.service.update}` : endpoints.service.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.serviceName}
      />
    </>
  );
};

export default ServiceIndex;
