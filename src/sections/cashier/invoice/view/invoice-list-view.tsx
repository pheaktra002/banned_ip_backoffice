import { preload } from 'swr';
import { useState, useCallback } from 'react';

import { Stack, Tooltip, IconButton, Typography, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { fCurrency } from 'src/utils/format-number';
import { fetcher, endpoints } from 'src/utils/axios';
import { fTime, fromDatabase } from 'src/utils/format-time';

import { fetchPdf } from 'src/services/fetch-pdf.service';
import DatableColumnType from 'src/models/data-table-column';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import MyContainer from 'src/components/customize/my-container';
import PdfViewerDialog from 'src/components/custom-dialog/pdf-dialog';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { TInvoiceList, InvoiceStatus } from 'src/types/invoice';

// ----------------------------------------------------------------------

export default function PreInvoiceListView() {
  const pdfViewerDialog = useBoolean();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const router = useRouter();

  const cols: DatableColumnType[] = [
    {
      name: 'invoice_number',
      id: 'invoice_number',
      label: 'Invoice Number',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: TInvoiceList }) => (
        <Typography variant='body2'>
          {row.invoiceNumber}
        </Typography>
      ),
    },
    {
      name: 'patientCode',
      id: 'patient_code',
      label: 'Patient Code',
      searchable: true,
      orderable: false,
      visible: false,
    },
    {
      name: 'patient_name',
      id: 'patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: TInvoiceList }) => (
        <ListItemText
          primary={row.patientName}
          secondary={row.patientCode}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
    {
      name: 'division',
      id: 'division',
      label: 'Division',
      searchable: false,
      orderable: false,
    },
    {
      name: 'created_at',
      id: 'created_at',
      label: 'Created At',
      searchable: true,
      orderable: true,
      datatype: 'date',
      Render: ({ row }: { row: TInvoiceList }) => (
        <ListItemText
          primary={fromDatabase(row.createdAt)}
          secondary={fTime(row.createdAt)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
    {
      name: 'transact_date',
      id: 'transact_date',
      label: 'Transact Date',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: TInvoiceList }) => (
        <ListItemText
          primary={fromDatabase(row.transactDate)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
    {
      name: 'totalAmountDue',
      id: 'totalAmountDue',
      label: 'Amount Due',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TInvoiceList }) => (
        <Typography variant="body2" noWrap>
          {fCurrency(row.totalAmountDue)}
        </Typography>
      ),
    },
    // {
    //   name: 'total_amount',
    //   id: 'total_amount',
    //   label: 'Total Amount',
    //   searchable: false,
    //   orderable: false,
    //   Render: ({ row }: { row: TInvoiceList }) => (
    //     <Typography variant="body2" noWrap>
    //       {fCurrency(row.totalAmount)}
    //     </Typography>
    //   ),
    // },
    {
      name: 'totalAmountPaid',
      id: 'totalAmountPaid',
      label: 'Amount Paid',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TInvoiceList }) => (
        <Typography variant="body2" noWrap>
          {fCurrency(row.totalAmountPaid)}
        </Typography>
      ),
    },
    {
      name: 'totalItems',
      id: 'totalItems',
      label: 'Total Items',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TInvoiceList }) => (
        <Typography variant="body2" noWrap>
          {row.totalItems}
        </Typography>
      ),
    },
    {
      name: 'discountAmount',
      id: 'discountAmount',
      label: 'Amount Discount',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: TInvoiceList }) => (
        <Typography variant="body2" noWrap>
          {fCurrency(row.discountAmount)}
        </Typography>
      ),
    },

    {
      name: 'invoice_status',
      id: 'invoice_status',
      label: 'Status',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: [
        { id: InvoiceStatus.PAID, text: InvoiceStatus.PAID },
        { id: InvoiceStatus.UNPAID, text: InvoiceStatus.UNPAID },
        { id: InvoiceStatus.PARTIAL, text: InvoiceStatus.PARTIAL },
      ],
      Render: ({ row }: { row: TInvoiceList }) => (
        <Label
          variant="soft"
          color={
            (row.invoiceStatus === InvoiceStatus.PAID && 'success') ||
            (row.invoiceStatus === InvoiceStatus.UNPAID && 'warning') ||
            (row.invoiceStatus === InvoiceStatus.PARTIAL && 'error') ||
            'default'
          }
        >
          {row.invoiceStatus}
        </Label>
      ),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TInvoiceList }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip
            title="View Invoice"
            arrow
            placement="top"
          >
            <IconButton
              size="small"
              onMouseOver={() => handlePreFetching(row)}
              onClick={() => handleViewPdf(endpoints.invoice.pdf(row.id))}
            >
              <Iconify
                icon='hugeicons:view'
              />
            </IconButton>
          </Tooltip>
          {row.invoiceStatus !== InvoiceStatus.PAID && (
            <Tooltip
              title='Edit Invoice'
              arrow
              placement="top"
            >
              <IconButton
                size="small"
                onMouseOver={() => handlePreFetching(row)}
                onClick={() =>
                  handleEditInvoice(row)}
              >
                <Iconify
                  icon='solar:pen-bold'
                />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      ),
    },
  ];

  // const handleRefreshTable = useCallback(() => {
  //   mutate();
  // }, [mutate]);

  // useEffect(() => {
  //   if (tableData.length) {
  //     handleRefreshTable();
  //   }
  // }, [handleRefreshTable, tableData.length]);

  // const TABS = [
  //   {
  //     value: filterEndPoint.list,
  //     label: 'All',
  //     color: 'default',
  //     count: tableData.length
  //   },
  //   {
  //     value: filterEndPoint.paid,
  //     label: 'Paid',
  //     color: 'success',
  //     count: getInvoiceLength(InvoiceStatus.PAID),
  //   },
  //   {
  //     value: filterEndPoint.unpaid,
  //     label: 'Unpaid',
  //     color: 'warning',
  //     count: getInvoiceLength(InvoiceStatus.UNPAID),
  //   },
  //   {
  //     value: filterEndPoint.partial,
  //     label: 'Partial',
  //     color: 'error',
  //     count: getInvoiceLength(InvoiceStatus.PARTIAL),
  //   }
  // ] as const;

  const handlePreFetching = async (row: TInvoiceList) => {
    try {
      if (row.invoiceStatus !== InvoiceStatus.PAID && row.id) {
        await preload(`${endpoints.invoice.detail(row.id)}`, fetcher);
      }
    } catch (e) {
      console.error('prefetching pre-invoice detail got error:', e);
    }
  };

  const handleViewPdf = useCallback(
    (endpoint: string) => {
      fetchPdf(endpoint, (url: string) => {
        setPdfUrl(url);
        pdfViewerDialog.onTrue();
      });
    },
    [pdfViewerDialog]
  );

  const handleEditInvoice = useCallback(
    (row: TInvoiceList) => {
      router.push(paths.cashier.invoice.edit(row.id), row);
    },
    [router]
  );


  return (
    <MyContainer title="Invoice List" path={paths.cashier.invoice.root}>
      <AsyncDataTable
        dataUrl={`${endpoints.invoice.list}`}
        columns={cols}
        FilterComponent={FilterHeader}
        refreshPage={false}
        autoIndex
      />

      <PdfViewerDialog
        open={pdfViewerDialog.value}
        onClose={pdfViewerDialog.onFalse}
        pdfUrl={pdfUrl}
      />
    </MyContainer>
  );
}
