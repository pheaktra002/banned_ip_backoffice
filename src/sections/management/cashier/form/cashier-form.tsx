import dayjs from 'dayjs';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import React, { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { Container } from '@mui/system';
import Button from '@mui/material/Button';
import { Grid, CardContent } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';

import CalculateAge from 'src/utils/calculate-age';

import FormProvider from 'src/components/hook-form';
import DetailsToolbar from 'src/components/toolbar-detail';
import { useSettingsContext } from 'src/components/settings';
import PatientInfoCard from 'src/components/customize/profile-info';

import FormItem from './form-item';
import TitleLine from './title-line';
import { IFormSubmit } from '../type';
import PaymentForm from './payment-form';
import { useBoolean } from '../../../../hooks/use-boolean';
import MyModal from '../../../../components/customize/my-modal';
import { toFix2 } from '../../../../constants/constant-function';
import InputList, { inputListType } from '../../../../components/customize/input-list';

export default function CashierForm({
  currentEvent,
  listInvoiceDetail,
  onDone,
  onClose,
  onError,
  formUrl,
}: IFormSubmit) {

  const EventSchema = Yup.object().shape({
    patientId: Yup.object().required('Patient is required'),
  });

  console.log("list invoice detail: ", listInvoiceDetail);

  const settings = useSettingsContext();
  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent || {
      invoiceDate: dayjs(new Date()),
      doctorId: '',
      paymentInRiel: 0,
      paymentInUsd: 0,
      dueRiel: 0,
      dueUsd: 0,
      grandTotalRiel: 0,
      grandTotalUsd: 0,
      invoiceItem: [
        { item: '', qty: 1, priceRiel: 4000, priceUsd: 1, totalRiel: 0, totalUsd: 0, discount: 0 },
      ],
    },
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  const invoiceInfo: inputListType[] = [
    {
      name: 'invoiceDate',
      label: 'Invoice date',
      required: true,
      type: 'date',
      width: { xs: 12, sm: 6 },
    },
    {
      name: 'discount',
      label: 'Discount',
      required: false,
      type: 'number',
      width: { xs: 12, sm: 6 },
    },
  ];
  const patientInfo: any = [
    { value: currentEvent.patientName, label: 'Patient Name', width: { xs: 12, sm: 6 } },
    { value: listInvoiceDetail.patient.gender, label: 'Gender', width: { xs: 12, sm: 6 } },
    { value: listInvoiceDetail.patient.dob ? CalculateAge(listInvoiceDetail.patient.dob) : 'N/A', label: 'Age', width: { xs: 12, sm: 6 } },
    { value: listInvoiceDetail.patient.proCityName, label: 'Location', width: { xs: 12, sm: 6 } },
    {
      value: `
      ${listInvoiceDetail.patient.proCityName} - 
      ${listInvoiceDetail.patient.districtName} - 
      ${listInvoiceDetail.patient.communeName} - 
      ${listInvoiceDetail.patient.villageName}`,
      label: 'Address', width: { xs: 12, sm: 12 }
    },
  ];

  // const [ setInvoiceItem] = useState<any>([]);
  const [total, setTotal] = useState({ riel: 0, usd: 0 });

  const handTotal = ({ riel, usd }: { riel: number; usd: number }) => {
    setTotal({ riel, usd });
    // setValue('grandTotalRiel', riel);
    // setValue('grandTotalUsd', usd);
  };

  const showPayment = useBoolean(false);

  // const [searchQuery, setSearchQuery] = useState('');
  // const debouncedQuery = useDebounce(searchQuery);
  // const {apiData, apiDataLoading} = useGetApi({
  //   url: endpoints.patient.list,
  //   limit: 40,
  //   offset: 0,
  //   query: searchQuery,
  // });

  useEffect(() => {
    // setInvoiceItem(_general)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const handleSearch = useCallback((inputValue: string) => {
  //   setSearchQuery(inputValue);
  // }, []);

  const onSubmit = handleSubmit(async (eventData) => {
    console.log('Data = ', eventData);
    onClose();
  });

  return (
    <>
      <DetailsToolbar
        backLink={paths.cashier.invoice.root}
        title={`Patient Code #${currentEvent.patientCode}`}
        createdAt={currentEvent.transactDate}
        status=''
      />
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>

        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Grid container spacing={1} sx={{ mb: 15, mt: 1 }}>

            <Grid item xs={12} md={6}>
              <PatientInfoCard
                patient={listInvoiceDetail.patient}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Stack>
                    <Box sx={{ mt: 3 }}>
                      <TitleLine title="Invoice information">
                        <Box sx={{ mt: 2 }}>
                          <InputList setValue={setValue} list={invoiceInfo} />
                        </Box>
                      </TitleLine>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <FormItem getGrandTotal={handTotal} />
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card
            variant="outlined"
            sx={{ bottom: 0, left: 0, width: '100%' }}
          >
            <CardContent>
              <Stack direction="row" justifyContent="center" spacing={1}>
                <LoadingButton
                  variant="contained"
                  type="submit"
                  onClick={onSubmit}
                  loading={isSubmitting}
                >
                  Save
                </LoadingButton>
                <LoadingButton
                  onClick={showPayment.onTrue}
                  variant="contained"
                  type="button"
                  loading={isSubmitting}
                >
                  Payment
                </LoadingButton>
                <LoadingButton variant="contained" type="button" loading={isSubmitting}>
                  Prescription
                </LoadingButton>
                <LoadingButton variant="contained" type="button" loading={isSubmitting}>
                  Label
                </LoadingButton>
                <Button type="button" variant="outlined" color="info">
                  Total : {toFix2(total.usd)} $
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <MyModal width="md" hookBoolean={showPayment}>
            <PaymentForm onClose={showPayment.onFalse} patientInfo={patientInfo} />
          </MyModal>
        </FormProvider>
      </Container>
    </>
  );
}
