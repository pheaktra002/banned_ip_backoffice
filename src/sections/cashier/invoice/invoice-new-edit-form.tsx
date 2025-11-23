import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';

import Card from '@mui/material/Card';
import { Button } from '@mui/material';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import CalculateAge from 'src/utils/calculate-age';
import { transferArrayToString } from 'src/utils/transfer-array-to-string';

import { ResponseData } from 'src/auth/types';
import { handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';

import {
  TFormHeader,
  TInvoiceItem,
  TInvoiceList,
  InvoiceStatus,
  TInvoiceDetailFormat,
} from 'src/types/invoice';

import InvoiceNewEditAddress from './invoice-new-edit-address';
import InvoiceNewEditDetails from './invoice-new-edit-details';

// ----------------------------------------------------------------------

type Props = {
  currentInvoice?: TInvoiceDetailFormat;
};

export default function InvoiceNewEditForm({ currentInvoice }: Props) {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const loadingSend = useBoolean();

  const defaultValues = useMemo(() => {
    const itemDetails = currentInvoice?.invoiceDetails.map((item) => ({
      ...item,
      fieldType: null,
    }));
    return {
      header: {
        name: transferArrayToString([
          currentInvoice?.invoiceHeader.patientName || '',
          currentInvoice?.invoiceHeader.nameEn || '',
          currentInvoice?.invoiceHeader.nameKh || '',
        ], ' | '),
        fullAddress: currentInvoice?.invoiceHeader.proCityName,
        age: CalculateAge(currentInvoice?.invoiceHeader.dob || 0),
        invoiceNumber: currentInvoice?.currentInvoice.invoiceNumber || 'N/A',
        patientCode: currentInvoice?.invoiceHeader.patientCode || '',
        phoneNumber: transferArrayToString([
          currentInvoice?.invoiceHeader.phone1 || '',
          currentInvoice?.invoiceHeader.phone2 || '',
        ], ','),
        status: currentInvoice?.currentInvoice.invoiceStatus || InvoiceStatus.UNPAID,
        totalAmount: currentInvoice?.currentInvoice.totalAmount || 0,
        totalAmountDue: currentInvoice?.currentInvoice.totalAmountDue || 0,
        totalAmountPaid: currentInvoice?.currentInvoice.totalAmountPaid || 0,
        totalItems: currentInvoice?.currentInvoice.totalItems || 0,
        transactDate: currentInvoice?.currentInvoice.transactDate,
        discountAmount: currentInvoice?.currentInvoice.discountAmount || 0,
        payAmount: currentInvoice?.currentInvoice.payAmount || 0,
        // division: currentInvoice?.invoiceHeader.division || '',
        notes: currentInvoice?.invoiceHeader.notes || '',
        paymentMethod: currentInvoice?.invoiceHeader.paymentMethod || '',
        membershipType: currentInvoice?.invoiceHeader.membershipType || '',
      } as TFormHeader,
      items: itemDetails || [
        {
          itemName: '',
          quantity: 1,
          unitPrice: 0,
          totalPrice: 0,
          fieldType: null,
        } as TInvoiceItem,
      ],
      InvoicePaymentHistory: currentInvoice?.invoicePaymentHistory || [],
    };
  }, [currentInvoice]);

  const methods = useForm({
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
    watch
  } = methods;

  const transformData = (data: any) => ({
    amountPaid: data?.payAmount ?? 0,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [reset, defaultValues]);

  const handleCreate = handleSubmit(async (data) => {
    // console.log("original data: ", data);
    const payload = transformData(data);
    loadingSend.onTrue();
    // console.log("payload: ", payload);

    try {
      const { id } = currentInvoice?.currentInvoice || {};
      const res = await handleUpdate(`${endpoints.invoice.store}/${id}`, payload);

      const { success, message } = res.data as ResponseData<TInvoiceList>;
      if (success) {
        enqueueSnackbar(`${message}`, { variant: 'success' });
        reset();
        router.push(paths.cashier.invoice.root);
      } else {
        enqueueSnackbar(`${message}`, { variant: 'warning' });
      }
    } catch (error) {
      console.error(error);
      enqueueSnackbar(`${error}`, { variant: 'error' });
    } finally {
      loadingSend.onFalse();
    }
  });

  const amountPaid = watch('header.payAmount');

  return (
    <FormProvider methods={methods}>
      <Card>
        <InvoiceNewEditAddress />
        <InvoiceNewEditDetails />
      </Card>

      <Stack justifyContent="flex-end" direction="row" spacing={2} sx={{ mt: 3 }}>
        <Button
          size="large"
          variant="outlined"
          color="inherit"
          onClick={() => router.push(paths.cashier.invoice.root)}
        >
          Cancel
        </Button>
        <LoadingButton
          size="large"
          variant="contained"
          loading={loadingSend.value && isSubmitting}
          onClick={handleCreate}
          disabled={amountPaid <= 0 || isSubmitting}
        >
          Save
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
