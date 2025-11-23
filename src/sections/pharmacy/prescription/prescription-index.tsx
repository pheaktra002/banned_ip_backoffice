import { useState } from 'react';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { generalHandleError } from 'src/constants/constant-function';

import MyContainer from 'src/components/customize/my-container';
import DeleteModal from 'src/components/customize/delete-modal';

import { IBgColor } from 'src/types/bg';

import { PrescriptionForm } from './components/prescription-form';
import { CustomTabPanel, PrescriptionTabs } from './components/prescription-tabs';
import { PrescriptionTable, defaultFilterVals } from './components/prescription-table';

const PrescriptionIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const [tab, setTab] = useState(0);

  const PAGE_NAME = 'Patient Prescription Dispensary';

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.listStock.delete}/${currentData.id}`);
      if (res?.success) {
        setMessage('Deleted successfully');
        setSnackBarBg('success');
        snackBar.onTrue();
        setRefreshPage((prev) => !prev);
        setCurrentData(null);
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e instanceof Error ? e.message : String(e));
    }
    deleteForm.onFalse();
  };

  return (
    <>
      <MyContainer
        title={PAGE_NAME}
        path={paths.pharmacy.prescription.root}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <PrescriptionTabs value={tab} onChange={(_, newValue) => setTab(newValue)} />

        <CustomTabPanel value={tab} index={0}>
          <PrescriptionTable
            dataUrl={endpoints.prescription.list}
            refreshPage={refreshPage}
            filterValues={[...defaultFilterVals.pending, ...defaultFilterVals.treated]}
          />
        </CustomTabPanel>

        <CustomTabPanel value={tab} index={1}>
          <PrescriptionTable
            dataUrl={endpoints.prescription.list}
            refreshPage={refreshPage}
            filterValues={defaultFilterVals.dispensed}
          />
        </CustomTabPanel>
      </MyContainer>

      <PrescriptionForm
        openForm={openForm}
        currentData={currentData}
        setCurrentData={setCurrentData}
        setRefreshPage={setRefreshPage}
        setSnackBarBg={setSnackBarBg}
        setMessage={setMessage}
        snackBar={snackBar}
      />

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={currentData?.name} />
    </>
  );
};

export default PrescriptionIndex;
