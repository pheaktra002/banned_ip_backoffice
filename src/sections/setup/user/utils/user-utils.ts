import { enqueueSnackbar } from 'notistack';

import { endpoints, getAccessToken } from 'src/utils/axios';

import { HOST_API } from 'src/config-global';
import { submitApi, deleteApi, handleUpdate } from 'src/api/api-form';

import { ImageFile } from '../types';

export const loadImageWithAuth = async (imagePath: string): Promise<string | null> => {
    if (!imagePath) return null;

    try {
        const token = getAccessToken();
        const response = await fetch(`${HOST_API}/uploads/${imagePath}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.ok) {
            const blob = await response.blob();
            return URL.createObjectURL(blob);
        }
    } catch (error) {
        console.error('Error loading image:', error);
    }

    return null;
};

export const createUserFormData = (
    userData: any,
    profileFile?: ImageFile,
    signatureFile?: ImageFile
): FormData => {
    const formData = new FormData();

    // Create user data blob
    const userBlob = new Blob([JSON.stringify(userData)], {
        type: 'application/json'
    });

    // Add user data as a Blob with application/json content type
    formData.append('user', userBlob);

    // Add profile and signature files if they exist and are new files
    if (profileFile?.file) {
        formData.append('profile', profileFile.file);
    }

    if (signatureFile?.file) {
        formData.append('signature', signatureFile.file);
    }

    return formData;
};

export const saveUser = async (
    userData: any,
    profileFile?: ImageFile,
    signatureFile?: ImageFile,
    isEdit = false
) => {
    const formData = createUserFormData(userData, profileFile, signatureFile);
    const formUrl = isEdit
        ? `${endpoints.user.update(userData.id?.toString() || '')}`
        : endpoints.user.store;

    try {
        const response = isEdit
            ? await handleUpdate(formUrl, formData)
            : await submitApi(formUrl, formData);

        enqueueSnackbar(response.data.message, {
            variant: response.data.status ? 'success' : 'error'
        });

        return response;
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
        enqueueSnackbar(errorMessage, { variant: 'error' });
        throw error;
    }
};

export const deleteUser = async (userId: number): Promise<any> => {
    try {
        const response = await deleteApi(`${endpoints.user.delete}/${userId}`);
        if (response?.success) {
            enqueueSnackbar('User deleted successfully', { variant: 'success' });
        } else {
            enqueueSnackbar(response?.message || 'Failed to delete user', { variant: 'error' });
        }
        return response;
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
        enqueueSnackbar(errorMessage, { variant: 'error' });
        throw error;
    }
};

export const changePassword = async (userId: string | number, passwordData: any): Promise<any> => {
    try {
        const response = await handleUpdate(endpoints.user.password(userId.toString()), passwordData);
        enqueueSnackbar(response?.data?.message, {
            variant: response?.data?.success ? 'success' : 'error'
        });
        return response;
    } catch (error) {
        enqueueSnackbar(error.message || 'Something went wrong.', { variant: 'error' });
        throw error;
    }
};

export const getUserStatusLabel = (state: number) => ({
    label: state === 1 ? 'Active' : 'Inactive',
    color: state === 1 ? 'success' : 'error'
}); 