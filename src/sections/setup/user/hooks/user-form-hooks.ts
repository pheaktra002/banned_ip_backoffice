import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState, useEffect, useCallback } from 'react';

import { endpoints, getAccessToken } from 'src/utils/axios';

import { HOST_API } from 'src/config-global';
import { submitApi, handleUpdate } from 'src/api/api-form';

import { User, FormRole, ImageFile, UserFormValues } from '../types';

// Validation schema for user form
export const userValidationSchema = Yup.object().shape({
  username: Yup.string().required('Username is required'),
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  gender: Yup.string().required('Gender is required'),
  cardId: Yup.string().required('Card ID is required'),
  position: Yup.string().required('Position is required'),
  campus: Yup.string().required('Campus is required'),
  state: Yup.string().required('Status is required.'),
  roleList: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.string().required(),
        authority: Yup.string().required(),
      })
    )
    .min(1, 'At least one role must be selected.')
    .required('Role is required.'),
});

/**
 * Custom hook to handle form initialization and submission
 */
export function useUserForm(
  currentUser: User | null,
  onDone?: VoidFunction,
  onError?: (error: string) => void
) {
  const [dobState, setDobState] = useState<Date | null>(
    currentUser?.dob ? new Date(currentUser.dob as string) : null
  );

  // Initialize the form with react-hook-form
  const methods = useForm<UserFormValues>({
    resolver: yupResolver(userValidationSchema),
    defaultValues: {
      ...currentUser,
      state: currentUser?.state?.toString() || '1',
      roleList:
        currentUser?.roleList?.map((role) => ({
          id: role.id,
          authority: role.authority,
        })) || [],
    } as any,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
    watch,
  } = methods;

  const profileImage = watch('profile') as ImageFile | undefined;
  const signatureImage = watch('signature') as ImageFile | undefined;

  // Handle profile image change
  const handleProfileChange = useCallback(
    (file: File) => {
      const preview = URL.createObjectURL(file);
      setValue('profile', { file, preview });
    },
    [setValue]
  );

  // Handle signature image change
  const handleSignatureChange = useCallback(
    (file: File) => {
      const preview = URL.createObjectURL(file);
      setValue('signature', { file, preview });
    },
    [setValue]
  );

  // Handle form submission
  const onSubmit = handleSubmit(async (formData) => {
    try {
      const formDataToSend = new FormData();

      // Create user data blob
      const userBlob = new Blob(
        [
          JSON.stringify({
            id: currentUser?.id || null,
            username: formData.username,
            firstName: formData.firstName,
            lastName: formData.lastName,
            gender: formData.gender,
            cardId: formData.cardId,
            position: formData.position,
            email: formData.email || undefined,
            phone: formData.phone || undefined,
            campus: formData.campus,
            state: parseInt(formData.state, 10),
            roleList: formData.roleList.map((role: FormRole) => ({
              id: parseInt(role.id, 10),
              authority: role.authority,
            })),
            dob: dobState?.toISOString(),
          }),
        ],
        { type: 'application/json' }
      );

      // Add user data as a Blob with application/json content type
      formDataToSend.append('user', userBlob);

      // Add profile and signature files if they exist and are new files
      if (formData.profile?.file) {
        formDataToSend.append('profile', formData.profile.file);
      }

      if (formData.signature?.file) {
        formDataToSend.append('signature', formData.signature.file);
      }

      const formUrl =
        currentUser?.id !== 0
          ? `${endpoints.user.update(currentUser?.id?.toString() || '')}`
          : endpoints.user.store;

      const response =
        currentUser?.id !== 0
          ? await handleUpdate(formUrl, formDataToSend)
          : await submitApi(formUrl, formDataToSend);

      enqueueSnackbar(response.data.message, {
        variant: response.data.status ? 'success' : 'error',
      });

      onDone?.();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
      if (onError) onError(errorMessage);
    }
  });

  return {
    methods,
    dobState,
    setDobState,
    onSubmit,
    isSubmitting,
    profileImage,
    signatureImage,
    handleProfileChange,
    handleSignatureChange,
  };
}

/**
 * Custom hook to load and manage user images
 */
export function useUserImages(currentUser: User | null, setValue: any) {
  // Load profile and signature images with authentication
  useEffect(() => {
    const loadImages = async () => {
      if (!currentUser) return;

      // Load profile image if available
      if (currentUser.profilePath) {
        try {
          const token = getAccessToken();
          const response = await fetch(`${HOST_API}/uploads/${currentUser.profilePath}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (response.ok) {
            const blob = await response.blob();
            const imageUrl = URL.createObjectURL(blob);
            setValue('profile', {
              path: currentUser.profilePath,
              preview: imageUrl,
            });
          }
        } catch (error) {
          console.error('Error loading profile image:', error);
        }
      }

      // Load signature image if available
      if (currentUser.signaturePath) {
        try {
          const token = getAccessToken();
          const response = await fetch(`${HOST_API}/uploads/${currentUser.signaturePath}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (response.ok) {
            const blob = await response.blob();
            const imageUrl = URL.createObjectURL(blob);
            setValue('signature', {
              path: currentUser.signaturePath,
              preview: imageUrl,
            });
          }
        } catch (error) {
          console.error('Error loading signature image:', error);
        }
      }
    };

    loadImages();
  }, [currentUser, setValue]);

  // Clean up created object URLs when component unmounts
  useEffect(
    () => () => {
      if (currentUser?.profilePath) {
        setValue('profile', (prev: ImageFile | undefined) => {
          if (prev?.preview) {
            URL.revokeObjectURL(prev.preview);
          }
          return prev;
        });
      }

      if (currentUser?.signaturePath) {
        setValue('signature', (prev: ImageFile | undefined) => {
          if (prev?.preview) {
            URL.revokeObjectURL(prev.preview);
          }
          return prev;
        });
      }
    },
    [currentUser, setValue]
  );
}
