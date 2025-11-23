import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { Container } from '@mui/system';
import {
  Card,
  Grid,
  Table,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  CardHeader,
  Typography,
  TableContainer,
} from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { deleteApi } from 'src/api/api-form';
import { useGetSWR } from 'src/api/treatment';
import DatableColumnType from 'src/models/data-table-column';
import { propertyType } from 'src/models/data-table/search-prop';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import MyModal from 'src/components/customize/my-modal';
import { LoadingScreen } from 'src/components/loading-screen';
import DeleteModal from 'src/components/customize/delete-modal';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { ItemType, isPharmacy } from 'src/types/item-type';

import { useOtherDispensaryInvoice } from '../provider';
import { OtherDispensaryInvoiceDetailFields } from '../types';
import OtherDispensaryInvoiceDetailForm from '../form/detail-form';

const DetailDispenseTable = () => {
  const openForm = useBoolean(false);
  const openStockForm = useBoolean();
  const deleteModal = useBoolean();
  const [stockData, setStockData] = useState();
  const [selectedRowId, setSelectedRowId] = useState('');
  const { invoiceHeader, isLoading } = useOtherDispensaryInvoice();
  const { data: detailResponse, mutate } = useGetSWR(
    endpoints.medicine.otherDispensaryDetail.findByInvoiceNumber(invoiceHeader?.invoiceNumber ?? '')
  );
  const detailData: OtherDispensaryInvoiceDetailFields[] = detailResponse?.data;

  if (isLoading) {
    return <LoadingScreen />;
  }

  const stockCols: DatableColumnType[] = [
    {
      name: 'itemName',
      id: 'mds.item_name',
      label: 'Item Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'itemType',
      id: 'item_type',
      label: 'Item Type',
      searchable: false,
      orderable: false,
    },
    {
      name: 'expiredDate',
      id: 'expired_date',
      label: 'Expired Date',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: any }) => fromDatabase(row.expiredDate),
    },
    {
      name: 'stockInHand',
      id: 'stock_in_hand',
      label: 'Stock In Hand',
      searchable: false,
      orderable: false,
    },
    {
      name: 'campus',
      id: 'campus',
      label: 'Campus',
      searchable: false,
      orderable: false,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: any }) => (
        <Button
          size="small"
          color="primary"
          variant="outlined"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => {
            setStockData(row);
            openForm.onTrue();
          }}
        >
          Add
        </Button>
      ),
    },
  ];

  const defaultStockFilterValue: propertyType[] = [
    {
      propName: 'mds.campus',
      value: invoiceHeader?.campus ?? null,
      type: 'string',
    },
    {
      propName: 'mds.item_type',
      value:
        invoiceHeader?.medicineType === ItemType.PHARMACY
          ? ItemType.PHARMACY
          : ItemType.LABORATORY_MATERIAL,
      type: 'string',
    },
    ...(invoiceHeader?.medicineType === ItemType.LABORATORY_MATERIAL
      ? [
        {
          propName: 'm.classification_name',
          value: invoiceHeader?.dispensaryType ?? null,
          type: 'string',
        },
      ]
      : []),
  ];

  const handleDelete = async () => {
    try {
      const res = await deleteApi(endpoints.medicine.otherDispensaryDetail.delete(selectedRowId));

      enqueueSnackbar(res.message);
      mutate();
    } catch (error) {
      enqueueSnackbar('Error deleting record', { variant: 'error' });
    } finally {
      deleteModal.onFalse();
      setSelectedRowId('');
    }
  };

  const formName = isPharmacy(invoiceHeader?.medicineType ?? '')
    ? 'Choose Medicine Stock' : 'Choose Item Stock';

  return (
    <>
      <Grid item xs={12} md={9}>
        <Card>
          <CardHeader
            title="Items"
            sx={{ mb: 3 }}
            action={
              !invoiceHeader?.isDispensed && (
                <Button
                  color="inherit"
                  variant="contained"
                  startIcon={<Iconify icon="material-symbols:add" />}
                  onClick={openStockForm.onTrue}
                >
                  Add
                </Button>
              )
            }
          />

          <TableContainer sx={{ overflow: 'unset' }}>
            <Scrollbar>
              <Table sx={{ minWidth: 680 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Item Name</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell>Remark</TableCell>
                    {!invoiceHeader?.isDispensed && <TableCell>Action</TableCell>}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {detailData && detailData.length > 0 ? (
                    detailData.map((row) => (
                      <TableRow key={row.id || row.invoiceNumber}>
                        <TableCell>{row.medicineName}</TableCell>
                        <TableCell>{row.quantity}</TableCell>
                        <TableCell>{row.remark}</TableCell>
                        {!invoiceHeader?.isDispensed && (
                          <TableCell>
                            <Button
                              color="error"
                              onClick={() => {
                                deleteModal.onTrue();
                                setSelectedRowId(row.id);
                              }}
                            >
                              Delete
                            </Button>
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        <Typography variant="body2" color="text.secondary">
                          No data
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Scrollbar>
          </TableContainer>
        </Card>
      </Grid>

      <MyModal width="lg" hookBoolean={openStockForm} formName={formName}>
        <Container maxWidth="lg">
          <AsyncDataTable
            orderByDef="mds.expired_date"
            orderDef='asc'
            dataUrl={endpoints.listStock.detail.list}
            FilterComponent={FilterHeader}
            columns={stockCols}
            refreshPage={false}
            defaultFilterVals={defaultStockFilterValue}
          />
        </Container>
      </MyModal>

      <MyModal width="sm" hookBoolean={openForm}>
        <OtherDispensaryInvoiceDetailForm
          medicineType={invoiceHeader?.medicineType}
          stockData={stockData}
          onDone={mutate}
          onClose={() => {
            openForm.onFalse();
            openStockForm.onFalse();
          }}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteModal} btnText="Delete" />
    </>
  );
};

export default DetailDispenseTable;
