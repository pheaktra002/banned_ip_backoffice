import React from 'react';

import { Card, Container } from '@mui/material';

import MyModal from 'src/components/customize/my-modal';
import { inputListType } from 'src/components/customize/input-list';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

interface InternalPatientSelectorProps {
  patientDialogOpen: any;
  patientInfoFields: inputListType[];
  endpoints: any;
  cols: any;
  settings: any;
}

const InternalPatientSelector: React.FC<InternalPatientSelectorProps> = ({
  patientDialogOpen,
  patientInfoFields,
  endpoints,
  cols,
  settings,
}) => (
  <>
    {/* Patient Info Input */}
    {patientInfoFields[0]?.render?.()}
    {/* Modal for patient selection */}
    <MyModal hookBoolean={patientDialogOpen} formName="Select Patient" width="lg">
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <Card>
          <AsyncDataTable
            dataUrl={`${endpoints.patient.list}`}
            columns={cols}
            autoIndex
            FilterComponent={FilterHeader}
            refreshPage={false}
          />
        </Card>
      </Container>
    </MyModal>
  </>
);

export default InternalPatientSelector;
