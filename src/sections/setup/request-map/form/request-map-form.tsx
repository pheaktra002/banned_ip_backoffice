import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { ROLES } from 'src/_mock/_role';
import { handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

export default function RequestMapForm({
  currentEvent,
  onDone,
  onClose
}: any) {
  const roleOptions = Object.entries(ROLES).map(([key, value]) => ({
    value,
    label: key.replace(/_/g, ' ').toUpperCase().replace('ROLE ', ''),
  }));

  const formInput: inputListType[] = [
    {
      name: 'configAttribute',
      label: 'Roles (Config Attribute)',
      type: 'selectMulti',
      required: true,
      options: roleOptions
    },
  ];

  const EventSchema = Yup.object().shape({
    configAttribute: Yup.array().min(1, 'At least one role is required').required('Roles are required'),
  });

  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      configAttribute: currentEvent?.configAttribute ? currentEvent.configAttribute.split(',') : [],
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (eventData: any) => {
    try {
      const processedData = {
        configAttribute: Array.isArray(eventData.configAttribute) ? eventData.configAttribute.join(',') : eventData.configAttribute || '',
      };

      const url = endpoints.requestMap.update(currentEvent.id);
      const response = await handleUpdate(url, processedData);

      enqueueSnackbar(response.data.message, { variant: response.data.success ? 'success' : 'error' });
      onDone?.();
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
