import { Card } from '@mui/material';
import { Container } from '@mui/system';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';

import { useSettingsContext } from 'src/components/settings';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

// ----------------------------------------------------------------------

export default function TbHistory({ id }: { id: number | string }) {
  const settings = useSettingsContext();

  // ----------------------------------------------------------------------

  const cols: DatableColumnType[] = [
    {
      name: 'patientName', // response name
      id: 'patient_name', // table field name
      label: 'Patient Name',
      searchable: false,
      orderable: false,
    },
    {
      name: 'doctorName', // response name
      id: 'doctorName', // table field name
      label: 'Doctor',
      searchable: false,
      orderable: false,
    },
    {
      name: 'reasonForVisit', // response name
      id: 'reasonForVisit', // table field name
      label: 'Reason',
      searchable: false,
      orderable: false,
    },
    {
      name: 'checkInDate', // response name
      id: 'check_in_date', // table field name
      label: 'Check in',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: any }) =>
        row.checkInDate ? fromDatabase(row.checkInDate) : 'No Check-in',
    },
    {
      name: 'checkOutDate', // response name
      id: 'check_out_date', // table field name
      label: 'Check out',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: any }) =>
        row.checkOutDate ? fromDatabase(row.checkOutDate) : 'No Check-out',
    },
  ];

  // ----------------------------------------------------------------------

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <Card>
        <AsyncDataTable
          dataUrl={`${endpoints.visit.list}/${id}`}
          columns={cols}
          autoIndex
          hideFilter
          refreshPage={false}
          orderByDef="created_at"
          orderDef="desc"
        />
      </Card>
    </Container>
  );
}
