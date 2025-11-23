import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useMainValueList } from 'src/hooks/use-main-value-list';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { useGetSWR } from 'src/api/treatment';
import DatableColumnType from 'src/models/data-table-column';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IBgColor } from 'src/types/bg';

import LaboratoryTestForm from './form/laboratory-test-form';
import { useLaboratoryTestCols } from './utils/use-laboratory-test-cols';

const LaboratoryTestIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const [isEdit, setIsEdit] = useState(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Laboratory Tests';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const testSection = useMainValueList('Test Section', { valueKey: 'nameEn', labelKey: 'nameEn' });
  const { data: testParentResponse } = useGetSWR(endpoints.laboratory.test.parent);
  const testParent = (testParentResponse?.data || []).map((item: any) => ({
    value: item.id,
    label: item.testName,
  }));


  // Define table columns for laboratory tests
  const cols: DatableColumnType[] = [
    ...useLaboratoryTestCols(),
    {
      name: 'testSection',
      id: 'test_section',
      label: 'Section',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: testSection.map((item: any) => ({
        id: item.value,
        text: item.label,
      })),
    },
    {
      name: 'parentName',
      id: 'parent_id',
      label: 'Parent',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: testParent.map((item: any) => ({
        id: item.value,
        text: item.label,
      })),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: any }) => (
        <ActionPopover
          onEdit={() => {
            setIsEdit(true);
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

  // Handle successful submission
  const doneSubmit = (testId: string, fullMessage = 'Successfully.') => {
    enqueueSnackbar(fullMessage, { variant: 'success' });
    setRefreshPage(!refreshPage);
  };

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.laboratory.test.delete}/${currentData.id}`);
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

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.laboratory.test.root}
        action={
          <ActionBtn
            title={`New ${PageName}`}
            onClick={() => {
              setIsEdit(false);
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
          dataUrl={endpoints.laboratory.test.list}
          columns={cols}
          autoIndex
          label=""
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width="md"
        hookBoolean={openForm}
        formName={`${isEdit ? 'Edit' : 'New'} ${PageName}`}
      >
        <LaboratoryTestForm
          isEdit={isEdit}
          currentData={currentData}
          onClose={() => {
            openForm.onFalse();
            setIsEdit(false);
          }}
          onSubmitSuccess={(testId) => {
            doneSubmit(testId, isEdit ? 'Updated successfully' : 'Created successfully');
            openForm.onFalse();
            setIsEdit(false);
          }}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.testName} />
    </>
  );
};

export default LaboratoryTestIndex;
