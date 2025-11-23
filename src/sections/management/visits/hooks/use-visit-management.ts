import { enqueueSnackbar } from 'notistack';
import { useState, useCallback } from 'react';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useMainValueList } from 'src/hooks/use-main-value-list';

import axiosInstance, { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import { useAuthContext } from 'src/auth/hooks';

import { TVisitListTable } from '../types';

export const useVisitManagement = () => {
  const router = useRouter();
  const snackBar = useBoolean(false);
  const [message] = useState<string>('');
  const [snackBarBg] = useState<'success'>('success');
  const [tab, setTab] = useState(0);
  const [refreshPage, setRefreshPage] = useState(true);
  const { user } = useAuthContext();
  const [openDelegateModal, setOpenDelegateModal] = useState(false);
  const [currentData, setCurrentData] = useState<any>(null);
  const [visitId, setVisitId] = useState<string>('');
  const [openUpdateReasonToVisitModal, setOpenUpdateReasonToVisitModal] = useState(false);
  const [updateReasonToVisitData, setUpdateReasonToVisitData] = useState<any>(null);
  const [openUpdateDivisionModal, setOpenUpdateDivisionModal] = useState(false);
  const [updateDivisionData, setUpdateDivisionData] = useState<any>(null);
  const openCheckoutConfirmDialog = useBoolean();
  const [checkoutVisitId, setCheckoutVisitId] = useState<string>('');
  const deleteForm = useBoolean();
  const reasonForDelete: any = useMainValueList('Reason For Delete Visit', { valueKey: 'nameEn', labelKey: 'nameEn' });

  const handleDelete = async (deleteReason: string) => {
    const response = await submitApi(endpoints.visit.delete(visitId), { reasonForDelete: deleteReason });

    deleteForm.onFalse();
    setRefreshPage((prev) => !prev);

    enqueueSnackbar(response.data.message, { variant: response.data.success ? 'success' : 'error' });
  };

  const handleUpdateReasonToVisit = async (id: string, reason: string) => {
    setUpdateReasonToVisitData({ id, reason });
    setOpenUpdateReasonToVisitModal(true);
  };

  const handleUpdateDivision = async (id: string, division: string) => {
    setUpdateDivisionData({ id, division });
    setOpenUpdateDivisionModal(true);
  };

  const handleUpdateReasonToVisitSubmit = async (id: string, reason: string) => {
    setRefreshPage((prev) => !prev);
    setOpenUpdateReasonToVisitModal(false);
    setUpdateReasonToVisitData(null);
  };

  const handleUpdateDivisionSubmit = async (id: string, division: string) => {
    try {
      const response = await axiosInstance.put(endpoints.visit.updateDivision(id), {
        division,
      });

      if (response.data.success) {
        enqueueSnackbar('Division updated successfully', { variant: 'success' });
        setRefreshPage((prev) => !prev);
      } else {
        enqueueSnackbar(response.data.message || 'Failed to update division', { variant: 'error' });
      }
    } catch (error) {
      console.error('Error updating division:', error);
      enqueueSnackbar('Failed to update division', { variant: 'error' });
    }

    setOpenUpdateDivisionModal(false);
    setUpdateDivisionData(null);
  };

  const handleViewVitalSign = useCallback(
    (row: TVisitListTable) => {
      router.push(paths.management.management.details(row.patientId), row.id);
    },
    [router]
  );

  const handleTabChange = (event: React.SyntheticEvent, tabValue: number) => {
    setTab(tabValue);
  };

  const handleViewDelegate = (data: any) => {
    console.log('handleViewDelegate called with data:', data);
    setOpenDelegateModal(true);
    setCurrentData(data);
  };

  const handleDelegateSubmit = async (doctorId: string | number) => {
    try {
      if (!currentData || !currentData.id) {
        enqueueSnackbar('No visit data available for delegation', { variant: 'error' });
        return;
      }

      // Add your API call here to update the doctor assignment
      const response = await axiosInstance.post(endpoints.visit.delegate, {
        visitId: currentData.id,
        doctorId,
      });
      if (response.data.success) {
        setRefreshPage((prev) => !prev);
        setOpenDelegateModal(false);
        setCurrentData(null);
        enqueueSnackbar('Delegate doctor successfully', { variant: 'success' });
      } else {
        enqueueSnackbar(response.data.message, { variant: 'error' });
      }
    } catch (error) {
      console.error('Delegate error:', error);
      enqueueSnackbar('Failed to delegate doctor', { variant: 'error' });
    }
  };

  const handleCheckout = async (id?: string) => {
    try {
      const currentVisitId = id || checkoutVisitId;
      console.log('handleCheckout called with id:', id, 'checkoutVisitId:', checkoutVisitId, 'currentVisitId:', currentVisitId);
      const url = `${endpoints.visit.checkout(currentVisitId)}`;
      console.log('Checkout URL:', url);

      const response = await submitApi(url, null);
      console.log('Checkout response:', response);

      enqueueSnackbar(response.data.message, { variant: response.data.success ? 'success' : 'error' });
      setRefreshPage((prev) => !prev);
    } catch (error) {
      console.error('Error checkout patient:', error);
      enqueueSnackbar(`${error.message || 'Something went wrong'}`, { variant: 'error' });
    }
  };

  const handleCheckoutConfirm = (id: string) => {
    console.log('handleCheckoutConfirm called with id:', id);
    setCheckoutVisitId(id);
    openCheckoutConfirmDialog.onTrue();
  };

  const handleCheckoutConfirmSubmit = () => {
    console.log('handleCheckoutConfirmSubmit called, checkoutVisitId:', checkoutVisitId);
    handleCheckout(checkoutVisitId);
    openCheckoutConfirmDialog.onFalse();
    setCheckoutVisitId('');
  };

  return {
    // State
    snackBar,
    message,
    snackBarBg,
    tab,
    refreshPage,
    user,
    openDelegateModal,
    currentData,
    visitId,
    openUpdateReasonToVisitModal,
    updateReasonToVisitData,
    openUpdateDivisionModal,
    updateDivisionData,
    openCheckoutConfirmDialog,
    checkoutVisitId,
    deleteForm,
    reasonForDelete,

    // Handlers
    handleDelete,
    handleUpdateReasonToVisit,
    handleUpdateReasonToVisitSubmit,
    handleUpdateDivision,
    handleUpdateDivisionSubmit,
    handleViewVitalSign,
    handleTabChange,
    handleViewDelegate,
    handleDelegateSubmit,
    handleCheckout,
    handleCheckoutConfirm,
    handleCheckoutConfirmSubmit,

    // Setters
    setOpenDelegateModal,
    setVisitId,
    setOpenUpdateReasonToVisitModal,
    setUpdateReasonToVisitData,
    setOpenUpdateDivisionModal,
    setUpdateDivisionData,
    setCheckoutVisitId,
  };
};
