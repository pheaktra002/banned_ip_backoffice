import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Grid } from '@mui/material';
import Container from '@mui/material/Container';

import FormProvider from 'src/components/hook-form';

import { RESULT_SUBJECT } from '../../../../_mock';
import CompleteTestSubject from './complete-test-subject';
import { useBoolean } from '../../../../hooks/use-boolean';
import { IFormSubmit } from '../../../../types/form-submit';
import FormAction from '../../../../components/customize/form-action';
import InputList, { inputListType } from '../../../../components/customize/input-list';

export default function CompleteTestForm({
  currentEvent,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {
  const formInput: inputListType[] = [
    {
      name: 'patientName',
      label: 'Patient Name',
      type: 'text',
      disabled: true,
      width: { xs: 12, sm: 6 },
    },
    {
      name: 'requestBy',
      label: 'Request By',
      type: 'text',
      width: { xs: 12, sm: 6 },
      disabled: true,
    },
    {
      name: 'dateOfBirth',
      label: 'Date of birth',
      type: 'text',
      width: { sm: 6, md: 3 },
      disabled: true,
    },
    { name: 'gender', label: 'Sex', type: 'text', width: { sm: 6, md: 3 }, disabled: true },
    {
      name: 'signature',
      label: 'Signature',
      type: 'text',
      width: { sm: 6, md: 3 },
      disabled: true,
    },
    { name: 'date', label: 'Date', type: 'text', width: { sm: 6, md: 3 }, disabled: true },
  ];
  const addSaveAndMore = useBoolean();

  const EventSchema = Yup.object().shape({
    // name: Yup.string().required("Name is required"),
  });

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (eventData) => {
    console.log(eventData);
    console.log('--------------------');
  });

  return (
    <Container>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <FormAction
          onClose={onClose}
          isSubmitting={isSubmitting}
          addSaveAndMore={currentEvent ? undefined : addSaveAndMore}
        >
          <InputList list={formInput} />
          <Grid container>
            {RESULT_SUBJECT.map((row, index) => (
              <CompleteTestSubject key={index} indexX={index} item={row} />
            ))}
          </Grid>
        </FormAction>
      </FormProvider>
    </Container>
  );
}
