import uuid from 'react-uuid';
import { useMemo } from 'react';

import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';
import { fDate } from 'src/utils/format-time';

import { useGetSWR } from 'src/api/treatment';

import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { TInvoiceHeader } from 'src/types/invoice';
import { TPreInvoiceList, TPreInvoiceHeader, TPreInvoiceDetailResponse } from 'src/types/pre-invoice';

import { TPreInvoiceItem } from '../types';
import InvoiceNewEditForm from '../invoice-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  currentData: TPreInvoiceList;
};
// ----------------------------------------------------------------------

export default function PreInvoiceNewView({ currentData }: Props) {
  const { transactDate, patientCode } = currentData;
  const ymd = fDate(transactDate, 'yyyy-MM-dd');

  const settings = useSettingsContext();

  const { data } = useGetSWR<TPreInvoiceDetailResponse>(`${endpoints.invoice.listDetail}?patientCode=${patientCode}&transactDate=${ymd}`);

  const currentInvoice = useMemo(() => {
    if (data?.data && typeof data.data === 'object') {
      const patient: TPreInvoiceHeader = {
        ...data.data.patient,
      };

      // Map invoiceDetails from API structure to form structure
      // API has finalPrice, form expects totalPrice
      const mappedInvoiceDetails = (data.data.invoiceDetails || []).map((item: any) => ({
        id: String(item.itemId || item.id || uuid()),
        invoiceId: item.invoiceId || null,
        itemName: item.itemName || '',
        itemType: item.itemType || '',
        quantity: Number(item.quantity) || 0,
        unitPrice: Number(item.unitPrice) || 0,
        totalPrice: Number(item.finalPrice || item.totalPrice) || 0,
        discountAmount: Number(item.discountAmount) || 0,
        isAddOn: false, // Items from DB are not add-ons
        fieldType: null,
      } as TPreInvoiceItem));

      return {
        patient: patient ?? {},
        currentInvoice: currentData,
        invoiceDetails: mappedInvoiceDetails,
      } as any;
    }
    return {
      patient: {} as TInvoiceHeader,
      currentInvoice: {} as TPreInvoiceList,
      invoiceDetails: [] as TPreInvoiceItem[],
    } as any;
  }, [currentData, data?.data]);
  // console.log("list currentInvoice: ", currentInvoice);
  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        heading="New Invoice"
        links={[
          {
            name: 'Home',
            href: paths.cashier.root,
          },
          {
            name: 'Pre-Invoice',
            href: paths.cashier.root,
          },
          { name: patientCode },
        ]}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <Container maxWidth='lg'>
        <InvoiceNewEditForm currentInvoice={currentInvoice as TPreInvoiceDetailResponse} />
      </Container>
    </Container >
  );
}
