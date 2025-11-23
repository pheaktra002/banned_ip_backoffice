import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { generalSubmitForm } from 'src/constants/constant-function';

import FormProvider from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IFormSubmit } from 'src/types/form-submit';

import { CampusFields, CampusUpdate } from '../types';

export default function DoctorForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const formInput: inputListType[] = [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'address', label: 'Address', type: 'text', rows: 3 },
  ];

  const EventSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
  });

  const { enqueueSnackbar } = useSnackbar();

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

  // Mapping function to map eventData to CampusUpdate
  const mapToDoctorUpdate = (eventData: CampusFields): CampusUpdate => ({
    id: eventData.id,
    name: eventData.name,
    address: eventData.address,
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
        addSaveAndMore: false,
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
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <InputList setValue={setValue} list={formInput} />
      </FormAction>
    </FormProvider>
  );
}
