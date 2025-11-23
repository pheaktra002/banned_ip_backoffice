import { Box } from '@mui/material';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';

import { UserFormProps } from '../types';
import { RoleField } from './user-role-fields';
import FormFieldset from '../components/form-fieldset';
import { BasicInfoFields } from './user-basic-info-fields';
import { useUserForm, useUserImages } from '../hooks/user-form-hooks';

/**
 * User form component for creating and editing users
 */
export default function UserForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  roles,
  hideSentitive
}: UserFormProps) {
  // Initialize form state and handlers
  const {
    methods,
    dobState,
    setDobState,
    onSubmit,
    isSubmitting,
    profileImage,
    signatureImage,
    handleProfileChange,
    handleSignatureChange,
  } = useUserForm(currentEvent, onDone, onError);

  // Load user images
  useUserImages(currentEvent, methods.setValue);

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        {/* User Information Section */}
        <FormFieldset>
          <BasicInfoFields
            dobState={dobState}
            profileImage={profileImage}
            signatureImage={signatureImage}
            onDateChange={setDobState}
            onProfileChange={handleProfileChange}
            onSignatureChange={handleSignatureChange}
          />
        </FormFieldset>

        <Box sx={{ height: { xs: 10, sm: 16 } }} />

        {!hideSentitive && (
          <>
            {/* User Role Section */}
            <FormFieldset>
              <RoleField roles={roles} />
            </FormFieldset>
          </>
        )}
      </FormAction>
    </FormProvider>
  );
}
