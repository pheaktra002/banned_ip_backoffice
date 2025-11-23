import dayjs from "dayjs";
import * as Yup from "yup";
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";

import FormProvider from 'src/components/hook-form';

import {_general} from "../../../../../_mock";
import {useBoolean} from "../../../../../hooks/use-boolean";
import {IFormSubmit} from "../../../../../types/form-submit";
import FormAction from "../../../../../components/customize/form-action";
import {generalSubmitForm} from "../../../../../constants/constant-function";
import InputList, {inputListType} from "../../../../../components/customize/input-list";




export default function PatientVaccinationForm({currentEvent, onDone, onClose, onError, formUrl}: IFormSubmit) {

  const formInput:inputListType[] = [
    {name: 'date', label: 'Date', type: 'date',required:true},
    {name: 'name', label: 'Vaccine', type: 'select',required:true,options:_general},
    {name: 'description', label: 'Description', type: 'text',rows:3},
  ]

  const EventSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
  });

  const addSaveAndMore = useBoolean();

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues: {...currentEvent,date:dayjs(new Date())},
  });

  const {
    handleSubmit,
    formState: {isSubmitting},
    getValues,
    setValue,
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    onClose();
    return ;
    eventData.name = eventData.name.toUpperCase().replace(' ','_')
   await generalSubmitForm({
     id:currentEvent.id,formUrl,onClose,onError,addSaveAndMore,setValue,getValues,onDone,eventData
   })
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} addSaveAndMore={currentEvent?undefined:addSaveAndMore}>
        <InputList setValue={setValue} list={formInput}/>
      </FormAction>
    </FormProvider>

  );
}
