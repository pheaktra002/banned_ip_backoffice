import uuid from 'react-uuid';
import { preload } from 'swr';
import { useRef, useMemo, useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import TextField from '@mui/material/TextField';
import TableContainer from '@mui/material/TableContainer';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { fDate } from 'src/utils/format-time';
import { fetcher, endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  TableNoData,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

import { InvoiceStatus } from 'src/types/invoice';
import { TPreInvoiceList, TPreInvoiceResponse } from 'src/types/pre-invoice';

import InvoiceTableRow from '../invoice-table-row';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'invoiceNumber', label: 'Patient Name' },
  { id: 'transactDate', label: 'Date' },
  { id: 'price', label: 'Total Amounts' },
  { id: 'totalItems', label: 'Total Items', align: 'center' },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Actions', align: 'center' },
];


// ----------------------------------------------------------------------

export default function PreInvoiceListView() {

  const settings = useSettingsContext();

  const router = useRouter();
  const { data, mutate } = useGetSWR<TPreInvoiceResponse>(`${endpoints.invoice.draft}`);

  const [searchTerm, setSearchTerm] = useState('');
  const prevSearchTermRef = useRef('');

  const tableData: TPreInvoiceList[] = useMemo(() => {
    if (Array.isArray(data?.data)) {
      return data.data;
    }
    return [];
  }, [data?.data]);

  const table = useTable();

  const dataFiltered = applyFilter({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
    searchTerm,
  });

  const denseHeight = table.dense ? 56 : 56 + 20;


  const notFound = (!dataFiltered.length) || !dataFiltered.length;


  const handleRefreshTable = useCallback(() => {
    mutate();
  }, [mutate]);

  useEffect(() => {
    if (tableData.length) {
      handleRefreshTable();
    }
  }, [handleRefreshTable, tableData.length]);

  useEffect(() => {
    // Reset to first page only when search term actually changes
    if (prevSearchTermRef.current !== searchTerm) {
      table.onChangePage(null, 0);
      prevSearchTermRef.current = searchTerm;
    }
  }, [searchTerm, table]);

  const handleCreateInvoice = useCallback(
    (row: TPreInvoiceList) => {
      router.push(paths.cashier.preInvoice.details(row.patientCode), row);
    },
    [router]
  );

  const handlePreFetching = async (row: TPreInvoiceList) => {
    try {
      const ymd = fDate(row.transactDate, 'yyyy-MM-dd');
      if (row.invoiceStatus === InvoiceStatus.DRAFT && row.patientCode) {
        await preload(`${endpoints.invoice.listDetail}?patientCode=${row.patientCode}&transactDate=${ymd}`, fetcher);
      }
    } catch (e) {
      console.error('prefetching pre-invoice detail got error:', e);
    }
  };

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  }, []);

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <CustomBreadcrumbs
        heading="List"
        links={[
          {
            name: 'Home',
            href: paths.management.root,
          },
          {
            name: 'Pre-Invoice',
            href: paths.cashier.root,
          },
          {
            name: 'List',
          },
        ]}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />

      <Card>
        <Stack spacing={2} sx={{ p: 3 }}>
          <TextField
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by patient name or patient code..."
            sx={{ width: 400 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>

          <Scrollbar>
            <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
              <TableHeadCustom
                order={table.order}
                orderBy={table.orderBy}
                headLabel={TABLE_HEAD}
                rowCount={dataFiltered.length}
                numSelected={table.selected.length}
                onSort={table.onSort}
              />

              <TableBody>
                {dataFiltered
                  .slice(
                    table.page * table.rowsPerPage,
                    table.page * table.rowsPerPage + table.rowsPerPage
                  )
                  .map((row) => (
                    <InvoiceTableRow
                      key={uuid()}
                      row={row}
                      onViewRow={() => handleCreateInvoice(row)}
                      onHover={() => handlePreFetching(row)}
                    />
                  ))}

                <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                />

                <TableNoData notFound={notFound} />
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>

        <TablePaginationCustom
          count={dataFiltered.length}
          page={table.page}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          onRowsPerPageChange={table.onChangeRowsPerPage}
          dense={table.dense}
          onChangeDense={table.onChangeDense}
        />
      </Card>
    </Container>
  );
}

// ----------------------------------------------------------------------

function applyFilter({
  inputData,
  comparator,
  searchTerm,
}: {
  inputData: TPreInvoiceList[];
  comparator: (a: any, b: any) => number;
  searchTerm: string;
}) {

  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis.map((el) => el[0]);

  // Apply search filter
  if (searchTerm) {
    inputData = inputData.filter(
      (invoice) =>
        invoice.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.patientCode?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return inputData;
}
