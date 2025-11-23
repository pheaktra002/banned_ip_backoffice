import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { yupResolver } from '@hookform/resolvers/yup';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { ItemType } from 'src/types/item-type';

import { OtherDispensaryInvoiceFields, OtherDispensaryInvoiceUpdate } from '../types';

export default function OtherDispensaryInvoiceForm({
  medicineType = ItemType.PHARMACY,
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: any) {
  const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
  const listCampus = Array.isArray(lookupCampus?.data) ? lookupCampus.data : [];
  const campusOptions = listCampus.map((campus) => ({
    value: campus.name,
    label: campus.name,
  }));
  const navigate = useNavigate();

  const laboratoryDispensaryTypeOptions = {
    TEST: 'Test',
    SUPPLY: 'Supply',
    REAGENT: 'Reagent',
  };

  const pharmacyDispensaryTypeOptions = {
    MOBILE_CLINIC: 'Mobile Clinic',
    DONATION: 'Donation',
    FIRST_AID: 'First Aid',
    MISCELLANEOUS: 'Miscellaneous',
  };

  const dispensaryTypeOptions =
    medicineType === ItemType.LABORATORY_MATERIAL
      ? laboratoryDispensaryTypeOptions
      : pharmacyDispensaryTypeOptions;

  const formInput: inputListType[] = [
    { name: 'campus', label: 'Campus', type: 'select', required: true, options: campusOptions },
    {
      name: 'dispensaryType',
      label: 'Dispensary Type',
      type: 'select',
      required: true,
      options: Object.entries(dispensaryTypeOptions).map(([value, label]) => ({
        value,
        label,
      })),
    },
    { name: 'remark', label: 'Remark', type: 'text' },
  ];

  const EventSchema = Yup.object().shape({
    campus: Yup.string().required('Campus is required'),
    dispensaryType: Yup.string().required('Dispensary type is required'),
  });

  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const update = (eventData: OtherDispensaryInvoiceFields): OtherDispensaryInvoiceUpdate => ({
    id: eventData.id,
    campus: eventData.campus,
    dispensaryType: eventData.dispensaryType,
    remark: eventData.remark,
  });

  const onSubmit = handleSubmit(async (eventData: any) => {
    try {
      const postData = currentEvent !== null ? update(eventData) : eventData;

      let response;

      if (currentEvent !== null) {
        response = await handleUpdate(formUrl, { ...postData, medicineType });
      } else {
        response = await submitApi(formUrl, { ...postData, medicineType });
      }

      console.log("vaneath", response);

      enqueueSnackbar(response.data.message, { variant: response.data.success ? 'success' : 'error' });

      if (medicineType === ItemType.LABORATORY_MATERIAL) {
        navigate(paths.laboratory.otherDistributeInvoice.detail(response.data.data.id));
      } else {
        navigate(paths.pharmacy.otherDispensaryInvoice.detail(response.data.data.id));
      }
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
