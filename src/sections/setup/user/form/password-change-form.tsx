import { useState } from 'react';

import { Box, IconButton, InputAdornment } from '@mui/material';

import Iconify from 'src/components/iconify';
import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

import { PasswordChangeFormProps } from '../types';
import FormFieldset from '../components/form-fieldset';
import { usePasswordChangeForm } from '../hooks/password-change-hooks';

/**
 * Form for changing user password
 */
export default function PasswordChangeForm({
  userId,
  onDone,
  onClose,
  onError,
  forceLogoutAfterChange = false,
}: PasswordChangeFormProps) {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { methods, isSubmitting, onSubmit } = usePasswordChangeForm(userId, onDone, onError, forceLogoutAfterChange);

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <FormFieldset>
          <RHFTextField
            name="currentPassword"
            type={showOldPassword ? 'text' : 'password'}
            label={<Required title="Current Password" />}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowOldPassword(!showOldPassword)} edge="end">
                    <Iconify icon={showOldPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Box sx={{ height: 32 }} />

          <RHFTextField
            name="password"
            type={showPassword ? 'text' : 'password'}
            label={<Required title="New Password" />}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Box sx={{ height: 16 }} />

          <RHFTextField
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            label={<Required title="Confirm Password" />}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                  >
                    <Iconify
                      icon={showConfirmPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </FormFieldset>
      </FormAction>
    </FormProvider>
  );
}
