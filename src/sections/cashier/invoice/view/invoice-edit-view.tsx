import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { TInvoiceList, TInvoiceItem, TInvoiceHeader, TInvoicePaidHistory, TInvoiceDetailResponse } from 'src/types/invoice';

import InvoiceNewEditForm from '../invoice-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  currentData: TInvoiceList | null;
};

export default function InvoiceEditView({ currentData }: Props) {
  const settings = useSettingsContext();

  // Call hooks at the top level (required by React rules)
  const { data, error, isLoading } = useGetSWR<TInvoiceDetailResponse>(
    currentData?.id ? `${endpoints.invoice.detail(currentData.id)}` : null
  );

  const currentInvoice = useMemo(() => {
    if (!currentData) {
      return {
        invoiceHeader: {} as TInvoiceHeader,
        currentInvoice: {} as TInvoiceList,
        invoiceDetails: [] as TInvoiceItem[],
        invoicePaymentHistory: [] as TInvoicePaidHistory[],
      } as TInvoiceDetailResponse;
    }

    if (data?.data && typeof data.data === 'object') {
      const patient: TInvoiceHeader = {
        ...data.data.invoiceHeader
      }
      return {
        invoiceHeader: patient ?? {} as TInvoiceHeader,
        currentInvoice: currentData ?? {} as TInvoiceList,
        invoiceDetails: data.data.invoiceDetails ?? [] as TInvoiceItem[],
        invoicePaymentHistory: data.data.invoicePaymentHistory ?? [] as TInvoicePaidHistory[],
      } as TInvoiceDetailResponse;
    }

    return {
      invoiceHeader: {} as TInvoiceHeader,
      currentInvoice: currentData,
      invoiceDetails: [] as TInvoiceItem[],
      invoicePaymentHistory: [] as TInvoicePaidHistory[],
    } as TInvoiceDetailResponse;
  }, [currentData, data?.data]);

  // Early return if currentData is null
  if (!currentData) {
    return (
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="50vh">
          <CircularProgress size={40} />
          <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
            Loading invoice data...
          </Typography>
        </Box>
      </Container>
    );
  }

  const { patientCode } = currentData;

  if (isLoading) {
    return (
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <CustomBreadcrumbs
          heading="Edit Invoice"
          links={[
            {
              name: 'Home',
              href: paths.cashier.root,
            },
            {
              name: 'Invoice',
              href: paths.cashier.invoice.root,
            },
            { name: patientCode || 'Loading...' },
          ]}
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="50vh">
          <CircularProgress size={40} />
          <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
            Loading invoice details...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <CustomBreadcrumbs
          heading="Edit Invoice"
          links={[
            {
              name: 'Home',
              href: paths.cashier.root,
            },
            {
              name: 'Invoice',
              href: paths.cashier.invoice.root,
            },
            { name: patientCode || 'Error' },
          ]}
          sx={{
            mb: { xs: 3, md: 5 },
          }}
        />
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="50vh">
          <Typography variant="h6" color="error">
            Failed to load invoice details
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
            Please try again or contact support if the problem persists.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        heading="Edit Invoice"
        links={[
          {
            name: 'Home',
            href: paths.cashier.root,
          },
          {
            name: 'Invoice',
            href: paths.cashier.invoice.root,
          },
          { name: patientCode },
        ]}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />
      <Container maxWidth='lg'>
        <InvoiceNewEditForm currentInvoice={currentInvoice} />
      </Container>
    </Container>
  );
}
