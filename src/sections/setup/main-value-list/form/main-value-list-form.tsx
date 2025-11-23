import * as Yup from 'yup';
import { useMemo } from 'react';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { ResponseData } from 'src/auth/types';
import { useGetSWR } from 'src/api/treatment';
import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IFormSubmit } from 'src/types/form-submit';

export default function MainValueListForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const { enqueueSnackbar } = useSnackbar();

  const { data: lookupMainValueList } = useLookup(`${endpoints.mainValue.lookup}`);
  const listMainValue = useMemo(
    () => (Array.isArray(lookupMainValueList?.data) ? lookupMainValueList.data : []),
    [lookupMainValueList]
  );

  // Fetch type options using SWR
  const { data: typeResponse } = useGetSWR(`${endpoints.mainValue.type}`);
  const typeOptions = (typeResponse?.data || []).map((item: string) => ({
    value: item,
    label: item,
  }));

  const formInput: inputListType[] = [
    { name: 'abbreviation', label: 'Abbreviation', type: 'text' },
    { name: 'nameEn', label: 'Name (English)', type: 'text', required: true },
    { name: 'nameKh', label: 'Name (Khmer)', type: 'text' },
    { name: 'type', label: 'Type', type: 'select', required: true, options: typeOptions },
    {
      name: 'parent',
      label: 'Parent',
      type: 'select',
      options: listMainValue.map((list) => ({
        value: list.name,
        label: list.name,
      })),
    },
    { name: 'value', label: 'Value', type: 'text' },
  ];

  const ValueListSchema = Yup.object().shape({
    nameEn: Yup.string().required('English name is required').max(100),
    type: Yup.string().required('Type is required').max(100),
    abbreviation: Yup.string().max(30),
    nameKh: Yup.string().max(100).nullable(),
    value: Yup.string().max(100).nullable(),
    parent: Yup.string().nullable(),
  });

  const methods = useForm({
    resolver: yupResolver(ValueListSchema),
    defaultValues: {
      ...currentEvent,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const transformData = (data: any) => ({
    abbreviation: data.abbreviation || null,
    nameEn: data.nameEn,
    nameKh: data.nameKh || null,
    type: data.type,
    parent: data.parent || null, // parent is now a string, not a number
    value: data.value || null,
    ordinal: data.ordinal ? Number(data.ordinal) : null,
  });

  const onSubmit = handleSubmit(async (formData) => {
    const dataSubmit = transformData(formData);

    try {
      let response;
      const id: string = currentEvent ? currentEvent.id : '';

      if (id) {
        response = await handleUpdate(`${formUrl}/${id}`, dataSubmit);
      } else {
        response = await submitApi(`${formUrl}`, dataSubmit);
      }

      const { success, message } = response.data as ResponseData<any>;

      if (success && onDone) {
        onDone();
      } else {
        enqueueSnackbar(`${message}`, { variant: 'warning' });
      }
    } catch (e) {
      enqueueSnackbar(`Submit value list got error: ${e}`, { variant: 'error' });
      if (onError) onError(e);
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
