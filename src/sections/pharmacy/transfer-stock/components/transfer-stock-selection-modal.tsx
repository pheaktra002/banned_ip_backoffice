import { Container } from '@mui/system';

import { ReturnType } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import DatableColumnType from 'src/models/data-table-column';
import { propertyType } from 'src/models/data-table/search-prop';

import MyModal from 'src/components/customize/my-modal';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

interface Props {
  isOpen: ReturnType;
  stockColumns: DatableColumnType[];
  defaultFilterProp: propertyType[];
}

export default function TransferStockSelectionModal({
  isOpen,
  stockColumns,
  defaultFilterProp,
}: Props) {
  return (
    <MyModal width="lg" hookBoolean={isOpen} formName="Choose Medicine Stock">
      <Container>
        <AsyncDataTable
          dataUrl={endpoints.listStock.detail.list}
          FilterComponent={FilterHeader}
          orderByDef="mds.expired_date"
          orderDef='asc'
          columns={stockColumns}
          refreshPage={false}
          defaultFilterVals={defaultFilterProp}
        />
      </Container>
    </MyModal>
  );
} 