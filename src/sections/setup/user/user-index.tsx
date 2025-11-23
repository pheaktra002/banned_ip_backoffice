import useSWR from 'swr';
import { enqueueSnackbar } from 'notistack';
import { useState, useCallback } from 'react';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import axiosInstance, { fetcher, endpoints } from 'src/utils/axios';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import DeleteModal from 'src/components/customize/delete-modal';
import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import CusConfirmDialog from 'src/components/customize/cus-confirm-dialog';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IBgColor } from 'src/types/bg';

import UserForm from './form/user-form';
import { User, initUser } from './types';
import { deleteUser } from './utils/user-utils';
import PasswordChangeForm from './form/password-change-form';
import { getUserColumns } from './components/user-table-columns';

// ========================================================================

const UserIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(initUser);

  const {
    data: roles,
    isLoading,
  } = useSWR(endpoints.user.getAllRole, fetcher);

  const roleData = isLoading ? [] : roles.data;

  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const passwordForm = useBoolean();
  const needToChangePasswordForm = useBoolean();
  const [message, setMessage] = useState<string>('');

  const PageName = 'User';

  const handleSuccess = () => {
    setRefreshPage(!refreshPage);
    setCurrentUser(initUser);
    snackBar.onTrue();
  };

  const handleError = useCallback((errorMessage: string) => {
    setMessage(errorMessage);
    setSnackBarBg('error');
    snackBar.onTrue();
  }, [snackBar]);

  const handleEdit = (user: User) => {
    openForm.onTrue();
    setCurrentUser(user);
  };

  const handleDelete = (user: User) => {
    deleteForm.onTrue();
    setCurrentUser(user);
  };

  const handlePasswordChange = (user: User) => {
    setCurrentUser(user);
    passwordForm.onTrue();
  };

  const handleNeedToChangePassword = (user: User) => {
    setCurrentUser(user);
    needToChangePasswordForm.onTrue();
  };

  const confirmDelete = async () => {
    try {
      await deleteUser(currentUser.id);
      setRefreshPage(!refreshPage);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete user';
      handleError(errorMessage);
    }
    deleteForm.onFalse();
  };

  const confirmForceChangePassword = async () => {
    console.log("vaneath", currentUser.id)
    const url = endpoints.user.forceChangePassword(currentUser.id);
    console.log("vaneath url:", url)

    const response = await axiosInstance.put(url);

    enqueueSnackbar(
      response.data.message,
      { variant: response.data.success ? 'success' : 'error' }
    );

    needToChangePasswordForm.onFalse();
  }

  const columns = getUserColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
    onPasswordChange: handlePasswordChange,
    onNeedToChangePassword: handleNeedToChangePassword,
  });

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.setup.user.root}
        action={
          <ActionBtn
            title={`New ${PageName}`}
            onClick={() => {
              openForm.onTrue();
              setCurrentUser(initUser);
            }}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={endpoints.user.list}
          autoIndex
          columns={columns}
          FilterComponent={FilterHeader}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width="lg"
        hookBoolean={openForm}
        formName={`${currentUser?.id !== 0 ? 'Edit' : 'New'} ${PageName}`}
      >
        <UserForm
          onClose={openForm.onFalse}
          roles={isLoading ? [] : roleData}
          onDone={() => {
            handleSuccess();
            openForm.onFalse();
          }}
          onError={(text: string) => handleError(text)}
          currentEvent={currentUser}
          hideSentitive={false}
        />
      </MyModal>

      <MyModal
        width="sm"
        hookBoolean={passwordForm}
        formName="Change Password"
      >
        <PasswordChangeForm
          onClose={passwordForm.onFalse}
          onDone={passwordForm.onFalse}
          userId={currentUser?.id}
          username={currentUser?.username}
        />
      </MyModal>

      <CusConfirmDialog
        open={needToChangePasswordForm}
        onClose={needToChangePasswordForm.onFalse}
        onConfirm={() => confirmForceChangePassword()}
        title="Need to change password"
        message="Are you sure you want to need to force change password?"
      />

      <DeleteModal
        onDelete={confirmDelete}
        boolHook={deleteForm}
        btnText={currentUser?.username}
      />
    </>
  );
};

export default UserIndex;
