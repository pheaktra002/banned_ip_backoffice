import { Box } from '@mui/system';
import { Tab, Tabs } from '@mui/material';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';

import { useCampusLookup } from 'src/api/lookup/use-campus-lookup';

import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import DeleteVisitModal from './delete-visit-modal';
import UpdateDivisionModal from './update-division-modal';
// Import extracted hooks, constants, and components
import { useVisitManagement } from './hooks/use-visit-management';
import DelegateModal from '../treatment/components/delegate-modal';
import UpdateReasonToVisitModal from './update-reason-to-visit-modal';
import { a11yProps, CustomTabPanel } from './components/visit-tab-panel';
import CusConfirmDialog from '../../../components/customize/cus-confirm-dialog';
import { createVitalSignColumns, createNotVitalSignColumns } from './components/visit-table-columns';
import { PAGE_NAME, getDefaultFilterProp, VITAL_SIGN_DEFAULT_FILTER_VAL, NOT_VITAL_SIGN_DEFAULT_FILTER_VAL } from './constants/visit-constants';

const VisitIndex = () => {
  const { searchList } = useCampusLookup();

  const {
    snackBar,
    message,
    snackBarBg,
    tab,
    refreshPage,
    user,
    openDelegateModal,
    visitId,
    openUpdateReasonToVisitModal,
    updateReasonToVisitData,
    openUpdateDivisionModal,
    updateDivisionData,
    openCheckoutConfirmDialog,
    deleteForm,
    reasonForDelete,
    handleDelete,
    handleUpdateReasonToVisit,
    handleUpdateReasonToVisitSubmit,
    handleUpdateDivision,
    handleUpdateDivisionSubmit,
    handleViewVitalSign,
    handleTabChange,
    handleViewDelegate,
    handleDelegateSubmit,
    handleCheckoutConfirm,
    handleCheckoutConfirmSubmit,
    setOpenDelegateModal,
    setVisitId,
    setOpenUpdateReasonToVisitModal,
    setOpenUpdateDivisionModal
  } = useVisitManagement();

  const defaultFilterProp = getDefaultFilterProp(user?.campus);

  const colsVitalSign = createVitalSignColumns({
    searchList: searchList.map((item) => ({ value: item.value, label: item.label })),
    handleViewVitalSign,
    handleCheckoutConfirm,
    handleViewDelegate,
    handleUpdateReasonToVisit,
    handleUpdateDivision,
    setVisitId,
    deleteForm,
  });

  const colsNotVitalSign = createNotVitalSignColumns({
    searchList: searchList.map((item) => ({ value: item.value, label: item.label })),
    handleViewVitalSign,
    handleCheckoutConfirm,
    handleViewDelegate,
    handleUpdateReasonToVisit,
    handleUpdateDivision,
    setVisitId,
    deleteForm,
  });

  return (
    <>
      <MyContainer
        title={PAGE_NAME}
        path={paths.management.management.visit}
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tab} onChange={handleTabChange} aria-label="basic tabs example">
            <Tab label="Waiting List" {...a11yProps(0)} />
            <Tab label="Vital Sign" {...a11yProps(1)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={tab} index={0}>
          <AsyncDataTable
            dataUrl={`${endpoints.visit.list}`}
            columns={colsNotVitalSign}
            FilterComponent={FilterHeader}
            orderByDef="v.created_at"
            refreshPage={refreshPage}
            defaultFilterProp={defaultFilterProp}
            defaultFilterVals={NOT_VITAL_SIGN_DEFAULT_FILTER_VAL}
          />
        </CustomTabPanel>
        <CustomTabPanel value={tab} index={1}>
          <AsyncDataTable
            dataUrl={`${endpoints.visit.list}`}
            columns={colsVitalSign}
            FilterComponent={FilterHeader}
            orderByDef="v.created_at"
            refreshPage={refreshPage}
            defaultFilterProp={defaultFilterProp}
            defaultFilterVals={VITAL_SIGN_DEFAULT_FILTER_VAL}
          />
        </CustomTabPanel>
      </MyContainer>

      <DeleteVisitModal
        open={deleteForm.value}
        onClose={deleteForm.onFalse}
        onDelete={handleDelete}
        reasonOptions={reasonForDelete}
        visitId={visitId}
      />
      <DelegateModal
        open={openDelegateModal}
        onClose={() => setOpenDelegateModal(false)}
        onSubmit={handleDelegateSubmit}
      />
      <UpdateReasonToVisitModal
        open={openUpdateReasonToVisitModal}
        onClose={() => setOpenUpdateReasonToVisitModal(false)}
        onSubmit={handleUpdateReasonToVisitSubmit}
        data={updateReasonToVisitData}
      />
      <UpdateDivisionModal
        open={openUpdateDivisionModal}
        onClose={() => setOpenUpdateDivisionModal(false)}
        onSubmit={handleUpdateDivisionSubmit}
        data={updateDivisionData}
      />
      <CusConfirmDialog
        open={openCheckoutConfirmDialog}
        onClose={() => openCheckoutConfirmDialog.onFalse()}
        onConfirm={handleCheckoutConfirmSubmit}
        title="Confirm Checkout"
        message="Are you sure you want to check out this patient? This action cannot be undone."
        actionButtonLabel="Check Out"
        actionButtonColor="primary"
      />
    </>
  );
};

export default VisitIndex;
