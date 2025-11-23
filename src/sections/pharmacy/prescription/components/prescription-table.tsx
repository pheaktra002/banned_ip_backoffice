import { useNavigate } from 'react-router-dom';

import { Chip, Stack, Tooltip, Typography, IconButton, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';

import { fTime, fromDatabase } from 'src/utils/format-time';

import { useAuthContext } from 'src/auth/hooks';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IListStockFields } from '../../list-stock/types';

interface PrescriptionTableProps {
  dataUrl: string;
  refreshPage: boolean;
  filterValues: any[];
}

export const defaultFilterVals = {
  pending: [
    {
      propName: 'p.is_dispensed',
      value: false,
      type: 'boolean',
    },
  ],
  dispensed: [
    {
      propName: 'p.is_dispensed',
      value: true,
      type: 'boolean',
    },
  ],
  treated: [
    {
      propName: 'v.is_treated',
      value: true,
      type: 'boolean',
    },
  ],
};

export function PrescriptionTable({ dataUrl, refreshPage, filterValues }: PrescriptionTableProps) {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const userCampus = user?.campus;

  const handleDispense = (item: any) => {
    navigate(`${paths.pharmacy.prescription.root}/${item.visitId}`);
  };

  const cols: DatableColumnType[] = [
    {
      name: 'prescriptionNo',
      id: 'prescription_no',
      label: 'Invoice',
      searchable: false,
      orderable: false,
    },
    {
      name: 'patientName',
      id: 'v.patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: false,
    },
    {
      name: 'gender',
      id: 'gender',
      label: 'Gender',
      searchable: false,
      orderable: false,
    },
    {
      name: 'hospitalName',
      id: 'hospital_name',
      label: 'Hospital',
      searchable: false,
      orderable: false,
    },
    {
      name: 'campus',
      id: 'v.campus',
      label: 'Campus',
      searchable: true,
      orderable: false,
    },
    {
      name: 'doctorName',
      id: 'doctor_name',
      label: 'Doctor',
      searchable: false,
      orderable: false,
    },
    {
      name: 'isDispensed',
      id: 'is_dispensed',
      label: 'Status',
      searchable: false,
      orderable: false,
      Render: ({ row }: any) =>
        row.isDispensed ? (
          <Chip
            label={
              <Typography fontWeight="bold" fontSize="small">
                Dispensed
              </Typography>
            }
            color="success"
            size="small"
            variant="soft"
            sx={{
              pointerEvents: 'none',
            }}
          />
        ) : (
          <Chip
            label={
              <Typography fontWeight="bold" fontSize="small">
                Not Dispensed
              </Typography>
            }
            color="error"
            size="small"
            variant="soft"
            sx={{
              pointerEvents: 'none',
            }}
          />
        ),
    },
    {
      name: 'createdAt',
      id: 'created_at',
      label: 'Created At',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => (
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
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: IListStockFields }) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title="Dispense" placement="top" arrow>
            <IconButton onClick={() => handleDispense(row)} size="small">
              <Iconify icon="typcn:input-checked" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <AsyncDataTable
      dataUrl={dataUrl}
      columns={cols}
      autoIndex
      FilterComponent={FilterHeader}
      refreshPage={refreshPage}
      defaultFilterVals={filterValues}
      defaultFilterProp={[
        { propName: 'v.campus', value: userCampus, type: 'string' },
      ]}
      orderByDef="p.created_at"
    />
  );
}
