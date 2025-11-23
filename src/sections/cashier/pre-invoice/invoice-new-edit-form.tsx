import * as Yup from 'yup';
import uuid from 'react-uuid';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import Card from '@mui/material/Card';
import { Button } from '@mui/material';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fDate } from 'src/utils/format-time';
import CalculateAge from 'src/utils/calculate-age';
import { transferArrayToString } from 'src/utils/transfer-array-to-string';

import { submitApi } from 'src/api/api-form';
import { ResponseData } from 'src/auth/types';

import FormProvider from 'src/components/hook-form';

import { ItemType } from 'src/types/item-type';
import {
  TFormHeader,
  InvoiceStatus,
  TPreInvoiceDetailResponse,
} from 'src/types/pre-invoice';

import { TPreInvoiceItem } from './types';
import InvoiceNewEditAddress from './invoice-new-edit-address';
import InvoiceNewEditDetails from './invoice-new-edit-details';

// ----------------------------------------------------------------------

type Props = {
  currentInvoice?: TPreInvoiceDetailResponse;
};

type TItem = {
  id: number | string;
  quantity?: number;
  discountAmount: number;
  itemType: string;
  isAddOn: boolean;
};

type TFormSubmit = {
  patientCode: string;
  transactDate: number | string;
  discountAmount: number;
  amountPaid: number;
  paymentMethod: string;
  membershipType: string;
  items: TItem[];
  notes: string;
};

export default function InvoiceNewEditForm({ currentInvoice }: Props) {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const loadingSend = useBoolean();
  const membership = currentInvoice?.patient.membershipType || '';

  const EventSchema = Yup.object().shape({
    header: Yup.object().shape({
      // division: Yup.string().required('Division is required'),
      paymentMethod: Yup.string().required('Payment method is required'),
      membershipType: Yup.string().required('Membership type is required'),
    }),
    items: Yup.array().optional(),
  });

  const defaultValues = useMemo(() => {
    const itemDetails = currentInvoice?.invoiceDetails.map((item: any) => ({
      ...item,
      id: item.id || uuid(), // Ensure each item has an ID
      invoiceId: item.invoiceId || null,
      // Ensure totalPrice is properly calculated from existing data
      totalPrice: Number(item.totalPrice) || (Number(item.quantity) * Number(item.unitPrice) - Number(item.discountAmount || 0)),
      quantity: Number(item.quantity) || 1,
      unitPrice: Number(item.unitPrice) || 0,
      discountAmount: Number(item.discountAmount) || 0,
      isAddOn: item.isAddOn !== undefined ? item.isAddOn : false,
      itemType: item.itemType || ItemType.SERVICE,
      fieldType: null,
    }));
    return {
      header: {
        name: transferArrayToString(
          [currentInvoice?.patient.nameEn || '', currentInvoice?.patient.nameKh || ''],
          ' | '
        ),
        membershipType: currentInvoice?.patient.membershipType || '',
        fullAddress: currentInvoice?.patient.proCityName,
        age: CalculateAge(currentInvoice?.patient.dob || 0),
        invoiceNumber: currentInvoice?.patient.invoiceNumber || 'N/A',
        patientCode: currentInvoice?.patient.patientCode || '',
        phoneNumber: transferArrayToString(
          [currentInvoice?.patient.phone1 || '', currentInvoice?.patient.phone2 || ''],
          ','
        ),
        status: currentInvoice?.currentInvoice.invoiceStatus || InvoiceStatus.DRAFT,
        totalAmount: currentInvoice?.currentInvoice.totalAmount || 0,
        totalAmountDue: 0.0,
        totalAmountPaid: 0.0,
        discountAmount: 0.0,
        payAmount: 0.0,
        totalItems: currentInvoice?.currentInvoice.totalItems || 0,
        transactDate: currentInvoice?.currentInvoice.transactDate,
        paymentMethod: '',
        notes: '',
      } as TFormHeader,
      items: itemDetails || [
        {
          id: uuid(),
          invoiceId: null,
          itemName: '',
          quantity: 1,
          unitPrice: 0,
          totalPrice: 0,
          discountAmount: 0,
          isAddOn: true,
          itemType: ItemType.SERVICE,
          fieldType: null,
        } as TPreInvoiceItem,
      ],
    };
  }, [currentInvoice]);

  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  // Scroll to first error field when validation fails
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const firstErrorField = Object.keys(errors)[0];
      let fieldName = '';

      // Handle nested errors (like header.division, header.paymentMethod)
      if (firstErrorField === 'header' && errors.header) {
        const headerErrors = errors.header as any;
        const firstHeaderError = Object.keys(headerErrors)[0];
        fieldName = `header.${firstHeaderError}`;
      } else {
        fieldName = firstErrorField;
      }

      // Find and scroll to the first error field
      const errorElement = document.querySelector(`[name="${fieldName}"]`);
      if (errorElement) {
        errorElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }
  }, [errors]);

  const transformData = (data: { header: TFormHeader; items: any }): TFormSubmit => {
    // Filter out items without a service selected and map to API format
    const itemDetails: TItem[] =
      data.items
        ?.filter((item: any) => {
          // Database items: itemName is string AND item has id
          const isDbItem = typeof item.itemName === 'string' && item.itemName && item.id;
          // New items: itemName is object with id
          const isNewItem = typeof item.itemName === 'object' && item.itemName?.id;

          const hasValidService = isDbItem || isNewItem;

          if (!hasValidService) {
            console.warn('Skipping item without service selected:', item);
          }
          return hasValidService;
        })
        .map((item: any) => ({
          // Get ID: from itemName object (new items) or from item.id (database items)
          id: typeof item.itemName === 'object' ? item.itemName.id : item.id,
          quantity: item.quantity || 0,
          discountAmount: item.discountAmount || 0,
          itemType: item.itemType || '',
          isAddOn: item.isAddOn || false,
        })) || [];

    return {
      patientCode: data.header.patientCode || '',
      transactDate: fDate(data.header.transactDate, 'yyyy-MM-dd') || 0,
      discountAmount: data.header.discountAmount || 0,
      amountPaid: data.header.payAmount || 0,
      // division: data.header.division || '',
      paymentMethod: data.header.paymentMethod || '',
      membershipType: data.header.membershipType || '',
      items: itemDetails,
      notes: data.header.notes || '',
    };
  };

  useEffect(() => {
    reset(defaultValues);
  }, [reset, defaultValues]);

  const handleCreate = handleSubmit(async (data) => {
    const payload = transformData(data as { header: TFormHeader; items: any });

    // Validate that at least one item exists after transformation
    // This includes both database items and newly added items with services selected
    if (!payload.items || payload.items.length === 0) {
      enqueueSnackbar('Please ensure at least one item has a valid service selected.', { variant: 'warning' });
      return;
    }

    loadingSend.onTrue();

    try {
      console.log('💾 Saving invoice with payload:', payload);
      const res = await submitApi(endpoints.invoice.store, payload);
      const { success, message } = res.data as ResponseData<any>;
      if (success) {
        enqueueSnackbar(message, { variant: 'success' });
        reset();
        router.push(paths.cashier.root);
      } else {
        enqueueSnackbar(message, { variant: 'warning' });
      }
    } catch (error) {
      console.error('Error saving invoice:', error);
      enqueueSnackbar(error, { variant: 'error' });
    } finally {
      loadingSend.onFalse();
    }
  });

  return (
    <FormProvider methods={methods}>
      <Card>
        <InvoiceNewEditAddress />
        <InvoiceNewEditDetails membership={membership} />
      </Card>

      <Stack justifyContent="flex-end" direction="row" spacing={2} sx={{ mt: 3 }}>
        <Button
          size="large"
          variant="outlined"
          color="inherit"
          onClick={() => router.push(paths.cashier.root)}
        >
          Cancel
        </Button>
        <LoadingButton
          size="large"
          variant="contained"
          loading={loadingSend.value && isSubmitting}
          onClick={handleCreate}
        >
          Save
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
