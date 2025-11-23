import React from 'react';

import { useRequestForm } from 'src/hooks/use-request-test-form';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';

import { RequestTestFormFields } from 'src/sections/laboratory/request-test/form/request-test-form-fields';

export default function PatientRequestTestForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: any) {
  // Use our custom hook
  const {
    methods,
    listDoctor,
    listHospital,
    priorityList,
    locationList,
    // requestTypeList,
    handleFormSubmit,
    isSubmitting,
    setValue,
  } = useRequestForm({
    currentEvent,
    onDone,
    onError,
    formUrl
  });

  return (
    <FormProvider methods={methods} onSubmit={handleFormSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <RequestTestFormFields
          setValue={(name: string, value: any) => setValue(name as any, value)}
          listDoctor={listDoctor}
          listHospital={listHospital}
          priorityList={priorityList}
          locationList={locationList}
          // requestTypeList={requestTypeList}
        />
      </FormAction>
    </FormProvider>
  );
}
