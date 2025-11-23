import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { Dispatch, SetStateAction } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import { useLookup } from 'src/api/lookup/use-lookup';
import { generalDoneSubmit, generalHandleError } from 'src/constants/constant-function';

import MyModal from 'src/components/customize/my-modal';
import FormAction from 'src/components/customize/form-action';
import FormProvider from 'src/components/hook-form/form-provider';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IBgColor } from 'src/types/bg';

interface PrescriptionFormProps {
  openForm: any;
  currentData: any;
  setCurrentData: (data: any) => void;
  setRefreshPage: (value: boolean) => void;
  setSnackBarBg: Dispatch<SetStateAction<IBgColor>>;
  setMessage: (message: string) => void;
  snackBar: any;
}

export function PrescriptionForm({
  openForm,
  currentData,
  setCurrentData,
  setRefreshPage,
  setSnackBarBg,
  setMessage,
  snackBar,
}: PrescriptionFormProps) {
  const PAGE_NAME = 'Patient Dispensary';

  // Fetch campus lookup data
  const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
  const listCampus = Array.isArray(lookupCampus?.data) ? lookupCampus.data : [];
  const campusOptions = listCampus.map((campus) => ({
    value: String(campus.name),
    label: campus.name,
  }));

  const formInput: inputListType[] = [
    {
      name: 'campus',
      label: 'Select campus',
      type: 'select',
      required: true,
      options: campusOptions,
    },
  ];

  const EventSchema = Yup.object().shape({
    campus: Yup.string().required('Campus name is required'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: currentData,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const doneSubmit = (_stockListId: string, fullMessage = '') => {
    generalDoneSubmit({
      setSnackBarBg,
      fullMessage,
      setRefreshPage,
      setMessage,
      setCurrentData,
      snackBar,
      currentData,
      PageName: PAGE_NAME,
    });
  };

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const onSubmit = handleSubmit(async (formData: any) => {
    try {
      const res = await submitApi(endpoints.listStock.store, formData);
      if (res?.data?.data?.id) {
        doneSubmit(res.data.data.id);
      }
    } catch (error) {
      handleError(error instanceof Error ? error.message : String(error));
    }
  });

  return (
    <MyModal
      width="sm"
      hookBoolean={openForm}
      formName={`${currentData ? 'Edit' : 'New'} ${PAGE_NAME}`}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <FormAction onClose={openForm.onFalse} isSubmitting={isSubmitting}>
          <InputList setValue={setValue} list={formInput} />
        </FormAction>
      </FormProvider>
    </MyModal>
  );
} 