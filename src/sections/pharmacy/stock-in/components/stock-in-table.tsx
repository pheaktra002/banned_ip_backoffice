

import { Card, Grid, Table, Button, TableRow, TableBody, TableCell, CardHeader, Typography, TableContainer } from "@mui/material";

import { useBoolean } from "src/hooks/use-boolean";

import Iconify from "src/components/iconify";
import Scrollbar from "src/components/scrollbar";
import { TableHeadCustom } from "src/components/table";
import ActionPopover from "src/components/customize/action-popover";

import { isPharmacy, ItemTypeValue } from "src/types/item-type";

import StockInRow from "./stock-in-row";
import StockInModal from "./stock-in-modal";
import { getStockInColumns } from "../utils/stock-in-column";
import { IListStockFields, IDetailStockFields } from "../../list-stock/types";

interface Props {
  stockListType: ItemTypeValue;
  stockListData: IListStockFields;
  mutate: () => void;
}

export default function StockInTable({ stockListType, stockListData, mutate }: Props) {
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const openMedicineForm = useBoolean();
  const isAddedStock = stockListData?.isStockIn;
  const detailStockData = stockListData?.detailStocks;


  const stockInCols = [
    {
      name: isPharmacy(stockListType) ? 'brandName' : 'itemName',
      id: isPharmacy(stockListType) ? 'brandName' : 'itemName',
      label: isPharmacy(stockListType) ? 'Brand Name' : 'Item Name',
      searchable: true,
      orderable: true,
    },
    ...getStockInColumns(),
    !isAddedStock && {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: () => (
        <ActionPopover
          onEdit={() => {
            openForm.onTrue();
          }}
          onDelete={() => {
            deleteForm.onTrue();
          }}
        />
      ),
    },
  ];




  return (
    <Grid item xs={12} md={9}>
      <Card>
        <CardHeader
          title={`Invoice Number: ${stockListData?.invoiceNumber}`}
          sx={{ mb: 3 }}
          action={
            !isAddedStock && (
              <Button
                color="inherit"
                variant="contained"
                startIcon={<Iconify icon="material-symbols:add" />}
                onClick={openMedicineForm.onTrue}
              >
                Add
              </Button>
            )
          }
        />

        <TableContainer sx={{ overflow: 'unset' }}>
          <Scrollbar>
            <Table sx={{ minWidth: 680 }}>
              <TableHeadCustom
                headLabel={stockInCols}
              />
              <TableBody>
                {detailStockData?.length > 0 ? (
                  detailStockData?.map((row: IDetailStockFields) => (
                    <StockInRow
                      handleRefresh={mutate}
                      row={row}
                      isAddedStock={isAddedStock}
                    />
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={stockInCols.length} align="center">
                      <Typography variant="body1" color="text.secondary">No data</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      </Card>

      <StockInModal
        stockListType={stockListType}
        stockListData={stockListData}
        mutate={mutate}
        openForm={openForm}
        openMedicineForm={openMedicineForm}
      />
    </Grid>);
}
