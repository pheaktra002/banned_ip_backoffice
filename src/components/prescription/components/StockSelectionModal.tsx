import { useParams } from 'react-router';

import { Card, Container, Typography } from '@mui/material';

import { ReturnType } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { PatientDTO } from 'src/models/treatment/patient-dto';
import { propertyType } from 'src/models/data-table/search-prop';
import { PatientVitalSignDTO } from 'src/models/treatment/vital-sign-dto';

import MyModal from 'src/components/customize/my-modal';
import { useSettingsContext } from 'src/components/settings';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { createStockColumns } from '../config/stock-columns.config';


interface StockSelectionModalProps {
  isOpen: ReturnType;
  onSelectStock: (stock: any) => void;
  visitCampus?: string;
  patient?: PatientDTO;
  vitalSign?: PatientVitalSignDTO;
}

export default function StockSelectionModal({
  isOpen,
  onSelectStock,
  visitCampus,
  patient,
  vitalSign,
}: StockSelectionModalProps) {
  const settings = useSettingsContext();
  const { visitId } = useParams();

  const stockCols = createStockColumns({
    handleSelectStock: onSelectStock,
  });

  const stockDefaultFilterProp: propertyType[] = [
    !visitId && {
      propName: 'mds.campus',
      value: visitCampus ?? '',
      type: 'string',
    },
  ].filter(Boolean) as propertyType[];

  const endpointUrl = visitId
    ? `${endpoints.listStock.detail.list}?visitId=${visitId}`
    : endpoints.listStock.detail.list;

  return (
    <MyModal width="lg" hookBoolean={isOpen}>
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        {(patient?.nameEn || vitalSign?.height || vitalSign?.weight) && (
          <Typography
            sx={{ mb: 2 }}
            variant="h6"
          >
            {[
              patient?.nameEn,
              vitalSign?.height && `Height: ${vitalSign.height}`,
              vitalSign?.weight && `Weight: ${vitalSign.weight}`
            ].filter(Boolean).join(' | ')}
          </Typography>
        )}
        <Card>
          <AsyncDataTable
            dataUrl={endpointUrl}
            columns={stockCols}
            FilterComponent={FilterHeader}
            defaultFilterVals={stockDefaultFilterProp}
            autoIndex
            orderByDef="mds.expired_date"
            orderDef="asc"
            refreshPage={false}
          />
        </Card>
      </Container>
    </MyModal>
  );
} 