import dayjs from "dayjs";
import * as Yup from "yup";
import { useSnackbar } from "notistack";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { endpoints } from "src/utils/axios";

import { ResponseData } from "src/auth/types";
import { useLookup } from "src/api/lookup/use-lookup";
import { submitApi, handleUpdate } from "src/api/api-form";

import FormProvider from 'src/components/hook-form';

import { TFollowUpInsert } from "../opd-types";
import { useBoolean } from "../../../../../hooks/use-boolean";
import { IFormSubmit } from "../../../../../types/form-submit";
import FormAction from "../../../../../components/customize/form-action";
import InputList, { inputListType } from "../../../../../components/customize/input-list";


export default function FollowUpForm({ currentEvent, onDone, onClose, onError, formUrl }: IFormSubmit) {

  const { enqueueSnackbar } = useSnackbar();

  const { data: lookupDoctor } = useLookup(`${endpoints.doctor.lookup}`);
  const listDoctor = Array.isArray(lookupDoctor?.data) ? lookupDoctor.data : [];
  const doctorOptions = listDoctor.map((doctor) => ({
    value: String(doctor.id),
    label: doctor.name,
  }));

  const formInput: inputListType[] = [
    { name: 'followUpDate', label: 'Date', type: 'date', required: true },
    { name: 'doctorId', label: 'Doctor', type: 'select', required: true, options: doctorOptions },
    { name: 'note', label: 'Subject', type: 'text', rows: 3 },
  ]

  const EventSchema = Yup.object().shape({
    date: Yup.string().required("Name is required"),
    doctorId: Yup.string().required("Doctor is required!"),
  });

  const addSaveAndMore = useBoolean();

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues: { ...currentEvent, date: dayjs(new Date()) },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const transformData = (currentData: any) => ({
    patientId: currentEvent ? currentEvent.patientId : '',
    doctorId: currentData ? currentData.doctorId : '',
    doctorName: currentData ? doctorOptions.find(option => option.value === currentData.doctorId)?.label : '',
    followUpDate: currentData ? dayjs(currentData.followUpDate).valueOf() : null,
    note: currentData ? currentData.note : '',
    treatmentId: currentData ? currentData.visitId : '',
    visitId: currentData ? currentData.visitId : ''
  }) as TFollowUpInsert;

  const onSubmit = handleSubmit(async (eventData) => {
    console.log("form data submit: ", eventData);

    eventData.date = dayjs(eventData.date).valueOf() as any;
    const dataSubmit = transformData(eventData);

    console.log("after data submit: ", dataSubmit);

    try {
      let response;
      const id: string = currentEvent ? currentEvent.id : '';
      if (id) {
        response = await handleUpdate(`${formUrl}/${id}`, dataSubmit);
      } else {
        response = await submitApi(`${formUrl}`, dataSubmit);
      }

      const { success, message } = response.data as ResponseData<any>;

      if (success) {
        enqueueSnackbar(`${message}`, { variant: 'success' });
        onClose();
      } else {
        enqueueSnackbar(`${message}`, { variant: 'warning' });
      }

    } catch (e) {
      console.error("Submit followup got error: ", e);
      enqueueSnackbar(`submit followup got error: ${e}`, { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} addSaveAndMore={currentEvent ? undefined : addSaveAndMore}>
        <InputList setValue={setValue} list={formInput} />
      </FormAction>
    </FormProvider>

  );
}
