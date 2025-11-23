import * as Yup from 'yup';
import { useMemo } from 'react';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';
import { ResponseData, ApiLookUpTypes } from 'src/auth/types';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IFormSubmit } from 'src/types/form-submit';
import {
  TTreatmentServiceInsert,
  TTreatmentServiceUpdate,
} from 'src/types/treatment';



export default function PatientServiceForm({ currentEvent, onClose, formUrl }: IFormSubmit) {
  const addSaveAndMore = useBoolean();
  const { enqueueSnackbar } = useSnackbar();
  const { data: lookupService } = useLookup(`${endpoints.service.lookup}`);

  const tmpListService = useMemo(
    () => (Array.isArray(lookupService?.data) ? lookupService.data : []),
    [lookupService?.data]
  );

  const listService = tmpListService.map((item: ApiLookUpTypes) => ({
    value: String(item.id),
    label: item.name,
  }));

  const formInput: inputListType[] = [
    { name: 'serviceId', label: 'Service', type: 'select', required: true, options: listService },
    { name: 'quantity', label: 'QTY', type: 'number', required: true },
  ];

  const EventSchema = Yup.object().shape({
    serviceId: Yup.string().required('Service is required'),
    quantity: Yup.string().required('Qty is required')
  });

  const defaultValues = useMemo(
    () => ({
      serviceId: currentEvent?.serviceId ?? '',
      quantity: currentEvent?.quantity ?? 1,
    }),
    [currentEvent?.quantity, currentEvent?.serviceId]
  );

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;


  const onSubmit = handleSubmit(async (eventData) => {
    console.log('event data submit: ', eventData);

    try {
      let response;

      const selectedServiceItem = tmpListService.find(
        (item: ApiLookUpTypes) => String(item.id) === String(eventData.serviceId)
      );

      if (!selectedServiceItem) {
        enqueueSnackbar(
          'Error: Could not find the selected service details. Please try again.',
          {
            variant: 'error',
          });
        return;
      }

      const dataSubmit = {
        ...eventData,
        visitId: currentEvent?.visitId ?? '',
        serviceName: selectedServiceItem.name,
        patientId: currentEvent?.patientId ?? '',
        patientCode: currentEvent?.patientCode ?? '',
      } as any;

      console.log('data submit', dataSubmit);

      if (currentEvent?.id) {
        (dataSubmit as TTreatmentServiceUpdate).id = currentEvent.id;
        response = await handleUpdate(`${formUrl}/${currentEvent.id}`, dataSubmit);
      } else {
        response = await submitApi(formUrl, dataSubmit as TTreatmentServiceInsert);
      }

      const { success, message } = response.data as ResponseData<any>;

      if (success) {
        onClose();
        enqueueSnackbar(`${message}`, { variant: 'success' });
      } else {
        enqueueSnackbar(`${message}`, { variant: 'warning' });
      }
    } catch (e) {
      console.error('Treatment service submit got error: ', e);
      enqueueSnackbar(`Data submit got error: ${e}`, { variant: 'error' });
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
