import { useState } from 'react';

import { Button } from '@mui/material';
import { Container } from '@mui/system';

import { ReturnType } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import MyModal from 'src/components/customize/my-modal';
import { useSettingsContext } from 'src/components/settings';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { getMedicineCols } from 'src/sections/setup/medicine/get-medicine-cols';

import { isPharmacy, ItemTypeValue } from 'src/types/item-type';

import StockInForm from '../form/stock-in-form';
import { IListStockFields } from '../../list-stock/types';

type Props = {
  stockListType: ItemTypeValue;
  stockListData: IListStockFields;
  mutate: () => void;
  openForm: ReturnType;
  openMedicineForm: ReturnType;
};

export default function StockInModal({
  stockListType,
  stockListData,
  mutate,
  openForm,
  openMedicineForm,
}: Props) {
  const settings = useSettingsContext();
  const [medicineData, setMedicineData] = useState<any>(null);
  const formData = { ...stockListData, ...medicineData };

  const baseCols = getMedicineCols();

  const medicineCols: DatableColumnType[] = [
    {
      name: isPharmacy(stockListType) ? 'brandName' : 'itemName',
      id: isPharmacy(stockListType) ? 'brand_name' : 'item_name',
      label: isPharmacy(stockListType) ? 'Brand Name' : 'Item Name',
      searchable: true,
      orderable: false,
    },
    isPharmacy(stockListType) && {
      name: 'medicineForm',
      id: 'medicine_form',
      label: 'Medicine Form',
      searchable: false,
      orderable: false,
    },
    ...baseCols,
    {
      name: 'action',
      id: 'action',
      label: 'Actions',
      Render: ({ row }: { row: any }) => (
        <Button
          size="small"
          color="primary"
          variant="outlined"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => {
            openForm.onTrue();
            setMedicineData(row);
          }}
        >
          Add
        </Button>
      ),
    },
  ].filter(Boolean) as DatableColumnType[];

  const endpoint = isPharmacy(stockListType)
    ? endpoints.medicine.list
    : endpoints.laboratory.item.list;
  const formName = isPharmacy(stockListType) ? 'Select Medicine' : 'Select Material';

  return (
    <>
      <MyModal hookBoolean={openMedicineForm} formName={formName} width="lg">
        <Container maxWidth={settings.themeStretch ? false : 'lg'}>
          <AsyncDataTable
            dataUrl={`${endpoint}`}
            columns={medicineCols}
            autoIndex
            orderByDef={`${isPharmacy(stockListType) ? 'brand_name' : 'item_name'}`}
            orderDef="asc"
            FilterComponent={FilterHeader}
            refreshPage={false}
          />
        </Container>
      </MyModal>

      <MyModal hookBoolean={openForm}>
        <StockInForm
          onClose={openForm.onFalse}
          onDone={() => {
            mutate();
            openForm.onFalse();
            openMedicineForm.onFalse();
          }}
          itemType={stockListType}
          formUrl={endpoints.listStock.detail.store}
          currentEvent={formData}
        />
      </MyModal>
    </>
  );
}
