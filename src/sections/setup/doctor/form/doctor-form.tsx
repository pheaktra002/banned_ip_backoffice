import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import FormProvider from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';

import { DoctorFields } from '../types';
import { useBoolean } from '../../../../hooks/use-boolean';
import { IFormSubmit } from '../../../../types/form-submit';
import FormAction from '../../../../components/customize/form-action';
import { generalSubmitForm } from '../../../../constants/constant-function';
import InputList, { inputListType } from '../../../../components/customize/input-list';

export default function DoctorForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const formInput: inputListType[] = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'card', label: 'Card', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'text', rows: 3 },
  ];

  const EventSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
  });

  const { enqueueSnackbar } = useSnackbar();
  const addSaveAndMore = useBoolean();

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    getValues,
    setValue,
  } = methods;

  // Mapping function to map eventData to DoctorUpdate
  const mapToDoctorUpdate = (eventData: DoctorFields) => ({
    id: eventData.id,
    card: eventData.card,
    name: eventData.name,
    description: eventData.description,
  });

  const onSubmit = handleSubmit(async (eventData: any) => {
    console.log('data submit: ', eventData);
    try {
      const postData = currentEvent !== null ? mapToDoctorUpdate(eventData) : eventData;
      await generalSubmitForm({
        id: currentEvent !== null ? currentEvent.id : null,
        formUrl,
        onClose,
        onError,
        addSaveAndMore,
        setValue,
        getValues,
        onDone,
        eventData: postData,
      });
    } catch (error) {
      console.error(error);
      enqueueSnackbar(`${error}`, { variant: 'error' });
    }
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
