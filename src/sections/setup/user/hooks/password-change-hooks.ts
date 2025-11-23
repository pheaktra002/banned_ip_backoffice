import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';

import { paths } from 'src/routes/paths';

import { useAuthContext } from 'src/auth/hooks';

import { PasswordChangeFormValues } from '../types';
import { changePassword } from '../utils/user-utils';

// Password validation schema
export const passwordValidationSchema = Yup.object().shape({
    currentPassword: Yup.string()
        .required('Current Password is required'),
    password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters'),
    confirmPassword: Yup.string()
        .required('Please confirm your password')
        .oneOf([Yup.ref('password')], 'Passwords must match'),
});

/**
 * Custom hook for password change form
 */
export function usePasswordChangeForm(
    userId?: number,
    onDone?: VoidFunction,
    onError?: (error: string) => void,
    forceLogoutAfterChange: boolean = false
) {
    const { refreshUser, logout } = useAuthContext();
    const navigate = useNavigate();

    const methods = useForm<PasswordChangeFormValues>({
        resolver: yupResolver(passwordValidationSchema),
        defaultValues: {
            password: '',
            confirmPassword: '',
            currentPassword: '',
        },
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
    } = methods;

    const onSubmit = handleSubmit(async (formData: PasswordChangeFormValues) => {
        try {
            await changePassword(userId || 0, formData);

            if (forceLogoutAfterChange) {
                // For forced password change, logout after successful change
                await logout();

                // navigate to lgoin
                navigate(paths.auth.jwt.login);
            } else {
                // For normal password change, refresh user data
                await refreshUser();
            }

            onDone?.();
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Something went wrong';
            if (onError) onError(errorMessage);
        }
    });

    return {
        methods,
        isSubmitting,
        onSubmit,
    };
} 