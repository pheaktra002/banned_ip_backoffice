import { useState } from 'react';

import { useGetSWR } from 'src/api/treatment';
import { useLookup } from 'src/api/lookup/use-lookup';

import { enqueueSnackbar } from 'src/components/snackbar';

import { IBgColor } from '../../../types/bg';
import { paths } from '../../../routes/paths';
import { endpoints } from '../../../utils/axios';
import { deleteApi } from '../../../api/api-form';
import { useBoolean } from '../../../hooks/use-boolean';
import MainValueListForm from './form/main-value-list-form';
import { MainValueList, blankMainValueList } from './types';
import MyModal from '../../../components/customize/my-modal';
import ActionBtn from '../../../components/customize/action-btn';
import DatableColumnType from '../../../models/data-table-column';
import MyContainer from '../../../components/customize/my-container';
import DeleteModal from '../../../components/customize/delete-modal';
import ActionPopover from '../../../components/customize/action-popover';
import { generalHandleError } from '../../../constants/constant-function';
import FilterHeader from '../../../components/async-data-table/filter-header';
import AsyncDataTable from '../../../components/async-data-table/async-data-table';

const MainValueListIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Main Value Lists';
  const [currentData, setCurrentData] = useState<MainValueList>(blankMainValueList);
  const [message, setMessage] = useState<string>('');

  const { data: lookupMainValueList } = useLookup(`${endpoints.mainValue.lookup}`);
  const listMainValue = Array.isArray(lookupMainValueList?.data) ? lookupMainValueList.data : [];

  const { data: typeResponse } = useGetSWR(`${endpoints.mainValue.type}`);
  const typeOptions = (typeResponse?.data || []).map((item: string) => ({
    id: item,
    text: item,
  }));

  const cols: DatableColumnType[] = [
    {
      name: 'abbreviation',
      id: 'abbreviation',
      label: 'Abbreviation',
      searchable: false,
      orderable: false,
    },
    {
      name: 'nameEn',
      id: 'name_en',
      label: 'Name',
      searchable: true,
      orderable: false,
    },
    {
      name: 'type',
      id: 'type',
      label: 'Type',
      searchable: true,
      orderable: false,
      datatype: 'select',
      selectArray: typeOptions,
    },
    {
      name: 'parent',
      id: 'parent',
      label: 'Parent',
      searchable: false,
      orderable: false,
      datatype: 'select',
      selectArray: listMainValue.map((mainValue) => ({
        id: mainValue.name,
        text: mainValue.name,
      })),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: MainValueList }) => (
        <ActionPopover
          onEdit={() => {
            setCurrentData(row);
            openForm.onTrue();
          }}
          onDelete={() => {
            setCurrentData(row);
            deleteForm.onTrue();
          }}
        />
      ),
    },
  ];

  const doneSubmit = (fullMessage = 'Successfully') => {
    enqueueSnackbar(`${fullMessage}`, { variant: 'success' });
    openForm.onFalse();
    setRefreshPage(!refreshPage);
  };

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.mainValue.delete}/${currentData.id}`);
      if (res?.success) {
        doneSubmit('Delete item success');
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }

    setRefreshPage(true);
    deleteForm.onFalse();
  };

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.setup.mainValueList.root}
        action={
          <ActionBtn
            title={`New ${PageName}`}
            onClick={() => {
              setCurrentData(blankMainValueList);
              openForm.onTrue();
            }}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.mainValue.list}`}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal hookBoolean={openForm} formName={`${currentData.id ? 'Edit' : 'New'} ${PageName}`}>
        <MainValueListForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData?.id ? `${endpoints.mainValue.update}` : endpoints.mainValue.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentData?.name ?? ''}
      />
    </>
  );
};

export default MainValueListIndex;
