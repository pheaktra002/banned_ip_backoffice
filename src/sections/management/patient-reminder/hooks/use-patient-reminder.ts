import { useState } from 'react';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { generalHandleError } from 'src/constants/constant-function';

import { IBgColor } from 'src/types/bg';

export const usePatientReminder = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');

  const snackBar = useBoolean(false);
  const openForm = useBoolean();
  const deleteForm = useBoolean();

  const handleEdit = (row: any) => {
    openForm.onTrue();
    setCurrentData(row);
  };

  const handleDelete = (row: any) => {
    deleteForm.onTrue();
    setCurrentData(row);
  };

  const handleNewPatientReminder = () => {
    openForm.onTrue();
    setCurrentData(null);
  };

  const doneSubmit = () => {
    openForm.onFalse();
    setRefreshPage((prev) => !prev);
  };

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDeleteConfirm = async () => {
    try {
      // Using generic endpoints as placeholder until patient reminder endpoints are created
      const res = await deleteApi(`${endpoints.generic.delete}/${currentData.id}`);
      if (res?.success) {
        doneSubmit();
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }
    deleteForm.onFalse();
  };

  return {
    // State
    refreshPage,
    currentData,
    message,
    snackBarBg,

    // Boolean hooks
    snackBar,
    openForm,
    deleteForm,

    // Handlers
    handleEdit,
    handleDelete,
    handleNewPatientReminder,
    doneSubmit,
    handleError,
    handleDeleteConfirm,
  };
}; 