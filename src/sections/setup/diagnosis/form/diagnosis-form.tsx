import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from 'src/hooks/use-boolean';

import { generalSubmitForm } from 'src/constants/constant-function';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IFormSubmit } from 'src/types/form-submit';

export default function DiagnosisForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const formInput: inputListType[] = [
    { name: 'diagnosisCode', label: 'Diagnosis Code', type: 'text', required: true },
    { name: 'diagnosisName', label: 'Diagnosis Name', type: 'text', required: true },
    { name: 'diagnosisGroup', label: 'Diagnosis Group', type: 'text' },
    { name: 'description', label: 'Description', type: 'text', rows: 3 },
  ];

  const EventSchema = Yup.object().shape({
    diagnosisCode: Yup.string().required('Diagnosis Code is required'),
    diagnosisName: Yup.string().required('Diagnosis Name is required'),
  });

  const addSaveAndMore = useBoolean();

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    getValues,
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    await generalSubmitForm({
      id: currentEvent ? currentEvent.id : null,
      formUrl,
      onClose,
      onError,
      addSaveAndMore,
      setValue,
      getValues,
      onDone,
      eventData,
    });
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction
        onClose={onClose}
        isSubmitting={isSubmitting}
        addSaveAndMore={currentEvent ? undefined : addSaveAndMore}
      >
        <InputList setValue={setValue} list={formInput} />
      </FormAction>
    </FormProvider>
  );
}
