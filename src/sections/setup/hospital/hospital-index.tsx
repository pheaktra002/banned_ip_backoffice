import { useState } from "react";

import { paths } from "src/routes/paths";

import { useBoolean } from "src/hooks/use-boolean";

import { endpoints } from "src/utils/axios";

import { deleteApi } from "src/api/api-form";
import DatableColumnType from "src/models/data-table-column";
import { generalDoneSubmit, generalHandleError } from "src/constants/constant-function";

import MyModal from "src/components/customize/my-modal";
import ActionBtn from "src/components/customize/action-btn";
import DeleteModal from "src/components/customize/delete-modal";
import MyContainer from "src/components/customize/my-container";
import ActionPopover from "src/components/customize/action-popover";
import FilterHeader from "src/components/async-data-table/filter-header";
import AsyncDataTable from "src/components/async-data-table/async-data-table";

import { IBgColor } from "src/types/bg";

import HospitalForm from "./form/hospital-form";

const HospitalIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Hospital Page';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'name',
      id: 'name',
      label: 'Hospital',
      searchable: true,
      orderable: true,
    },
    // {
    //   name: 'logoPath',
    //   id: 'logoPath',
    //   label: 'Logo',
    //   searchable: false,
    //   orderable: false,
    // },
    {
      name: 'address',
      id: 'address',
      label: 'Address',
      searchable: false,
      orderable: false,
    },
    {
      name: 'email',
      id: 'email',
      label: 'Email',
      searchable: false,
      orderable: false,
    },
    {
      name: 'website',
      id: 'website',
      label: 'Website',
      searchable: false,
      orderable: false,
    },
    {
      name: 'phone1',
      id: 'phone1',
      label: 'Phone 1',
      searchable: false,
      orderable: false,
    },
    {
      name: 'phone2',
      id: 'phone2',
      label: 'Phone 2',
      searchable: false,
      orderable: false,
    },
    {
      name: 'extension',
      id: 'extension',
      label: 'Extension',
      searchable: false,
      orderable: false,
    },
    {
      name: 'fax',
      id: 'fax',
      label: 'Fax',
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
      const res = await deleteApi(`${endpoints.hospital.delete}/${currentData.id}`);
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
        path={paths.setup.hospital.root}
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
          dataUrl={`${endpoints.hospital.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width="md"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <HospitalForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={currentData ? `${endpoints.hospital.update}` : endpoints.hospital.store}
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default HospitalIndex;
