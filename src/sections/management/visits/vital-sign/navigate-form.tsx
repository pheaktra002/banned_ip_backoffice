import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Container from "@mui/material/Container";

import { _general } from "../../../../_mock";
import FormProvider from "../../../../components/hook-form";
import FormAction from "../../../../components/customize/form-action";
import { generalSubmitForm } from "../../../../constants/constant-function";
import InputList, { inputListType } from "../../../../components/customize/input-list";

type Props = {
  currentEvent: any;
  onClose: VoidFunction;
  formUrl: string;
};


export default function NavigateForm({ currentEvent, onClose, formUrl }: Props) {

  const EventSchema = Yup.object().shape({
    patientId: Yup.string().required("patientId is required"),
  });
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

  const onError = () => { }
  const onDone = () => { }

  const onSubmit = handleSubmit(async (eventData) => {
    onClose();
    await generalSubmitForm({
      id:currentEvent.id,formUrl, onClose, onError, addSaveAndMore: true, setValue, getValues, onDone, eventData
    })
  });

  const formInput: inputListType[] = [
    { name: 'doctor', label: 'Doctor', type: 'select', options: _general },
  ]


  return (
    <Container>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <FormAction onClose={onClose} isSubmitting={isSubmitting}>
          <InputList list={formInput} />
        </FormAction>
      </FormProvider>
    </Container>

  );
}
