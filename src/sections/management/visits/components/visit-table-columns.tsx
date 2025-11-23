import { MenuItem, ListItemText } from '@mui/material';

import { fTime, fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';
import ActionPopover from 'src/components/customize/action-popover';

import { TVisitListTable } from '../types';

interface CreateColumnsProps {
  searchList: Array<{ value: string; label: string }>;
  handleViewVitalSign: (row: TVisitListTable) => void;
  handleCheckoutConfirm: (id: string) => void;
  handleViewDelegate: (data: any) => void;
  handleUpdateReasonToVisit: (id: string, reason: string) => void;
  handleUpdateDivision: (id: string, division: string) => void;
  setVisitId: (id: string) => void;
  deleteForm: { onTrue: () => void };
}

export const createVitalSignColumns = ({
  searchList,
  handleViewVitalSign,
  handleCheckoutConfirm,
  handleViewDelegate,
  handleUpdateReasonToVisit,
  handleUpdateDivision,
  setVisitId,
  deleteForm,
}: CreateColumnsProps): DatableColumnType[] => [
    {
      name: 'queueNumber',
      id: 'v.queue_number',
      label: 'Queue',
      searchable: false,
      orderable: true,
    },
    {
      name: 'patientName',
      id: 'v.patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'doctorName',
      id: 'v.doctor_name',
      label: 'Doctor',
      searchable: true,
      orderable: true,
    },
    {
      name: 'campus',
      id: 'v.campus',
      label: 'Campus',
      searchable: true,
      orderable: false,
      datatype: 'select',
      selectArray: searchList.map((item) => ({
        id: item.value,
        text: item.label,
      })),
    },
    {
      name: 'division',
      id: 'v.divison',
      label: 'Division',
      searchable: false,
      orderable: false,
    },
    {
      name: 'reasonForVisit',
      id: 'v.reason_for_visit',
      label: 'Reason',
      searchable: false,
      orderable: false,
    },
    {
      name: 'checkInDate',
      id: 'v.check_in_date',
      label: 'Check in',
      searchable: true,
      orderable: true,
      datatype: 'date',
      Render: ({ row }: { row: TVisitListTable }) => (
        <ListItemText
          primary={fromDatabase(row.checkInDate)}
          secondary={fTime(row.checkInDate)}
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
      name: 'checkOutDate',
      id: 'v.check_out_date',
      label: 'Check out',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: TVisitListTable }) =>
        row.checkOutDate ? (
          <ListItemText
            primary={fromDatabase(row.checkOutDate)}
            secondary={fTime(row.checkOutDate)}
            primaryTypographyProps={{ typography: 'body2', noWrap: true }}
            secondaryTypographyProps={{
              mt: 0.5,
              component: 'span',
              typography: 'caption',
            }}
          />
        ) : null,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TVisitListTable }) => (
        <ActionPopover>
          <MenuItem onClick={() => handleViewVitalSign(row)}>
            <Iconify icon="material-symbols:vital-signs-rounded" />
            Vital Sign
          </MenuItem>
          {!row.checkOutDate && (
            <MenuItem onClick={() => handleCheckoutConfirm(row.id)}>
              <Iconify icon="typcn:input-checked" />
              Checked Out
            </MenuItem>
          )}
          <MenuItem onClick={() => handleViewDelegate(row)}>
            <Iconify icon="material-symbols:assignment-ind" />
            Delegate doctor
          </MenuItem>
          <MenuItem onClick={() => handleUpdateReasonToVisit(row.id, row.reasonForVisit)}>
            <Iconify icon="material-symbols:edit" />
            Update reason to visit
          </MenuItem>
          <MenuItem onClick={() => handleUpdateDivision(row.id, row.division || '')}>
            <Iconify icon="material-symbols:edit" />
            Update Division
          </MenuItem>
          {!row.isTreated && (
            <MenuItem onClick={() => {
              setVisitId(row.id);
              deleteForm.onTrue();
            }}>
              <Iconify color="error.main" icon="material-symbols:delete-outline" />
              Delete
            </MenuItem>
          )}
        </ActionPopover>
      ),
    },
  ];

export const createNotVitalSignColumns = ({
  searchList,
  handleViewVitalSign,
  handleCheckoutConfirm,
  handleViewDelegate,
  handleUpdateReasonToVisit,
  handleUpdateDivision,
  setVisitId,
  deleteForm,
}: CreateColumnsProps): DatableColumnType[] => [
    {
      name: 'queueNumber',
      id: 'v.queue_number',
      label: 'Queue',
      searchable: false,
      orderable: true,
    },
    {
      name: 'patientName',
      id: 'v.patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'doctorName',
      id: 'v.doctor_name',
      label: 'Doctor',
      searchable: true,
      orderable: true,
    },
    {
      name: 'campus',
      id: 'v.campus',
      label: 'Campus',
      searchable: true,
      orderable: false,
      datatype: 'select',
      selectArray: searchList.map((item) => ({
        id: item.value,
        text: item.label,
      })),
    },
    {
      name: 'division',
      id: 'v.divison',
      label: 'Division',
      searchable: false,
      orderable: false,
    },
    {
      name: 'reasonForVisit',
      id: 'reasonForVisit',
      label: 'Reason',
      searchable: false,
      orderable: false,
    },
    {
      name: 'checkInDate',
      id: 'v.check_in_date',
      label: 'Check in',
      searchable: true,
      orderable: true,
      datatype: 'date',
      Render: ({ row }: { row: TVisitListTable }) => (
        <ListItemText
          primary={fromDatabase(row.checkInDate)}
          secondary={fTime(row.checkInDate)}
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
      name: 'checkOutDate',
      id: 'v.check_out_date',
      label: 'Check out',
      searchable: false,
      orderable: false,
      datatype: 'date',
      Render: ({ row }: { row: TVisitListTable }) =>
        row.checkOutDate ? (
          <ListItemText
            primary={fromDatabase(row.checkOutDate)}
            secondary={fTime(row.checkOutDate)}
            primaryTypographyProps={{ typography: 'body2', noWrap: true }}
            secondaryTypographyProps={{
              mt: 0.5,
              component: 'span',
              typography: 'caption',
            }}
          />
        ) : null,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: TVisitListTable }) => (
        <ActionPopover>
          <MenuItem onClick={() => handleViewVitalSign(row)}>
            <Iconify icon="material-symbols:vital-signs-rounded" />
            Vital Sign
          </MenuItem>
          {!row.checkOutDate && (
            <MenuItem onClick={() => handleCheckoutConfirm(row.id)}>
              <Iconify icon="typcn:input-checked" />
              Checked Out
            </MenuItem>
          )}
          <MenuItem onClick={() => handleViewDelegate(row)}>
            <Iconify icon="material-symbols:assignment-ind" />
            Delegate doctor
          </MenuItem>
          <MenuItem onClick={() => handleUpdateReasonToVisit(row.id, row.reasonForVisit)}>
            <Iconify icon="material-symbols:edit" />
            Update reason to visit
          </MenuItem>
          <MenuItem onClick={() => handleUpdateDivision(row.id, row.division || '')}>
            <Iconify icon="material-symbols:edit" />
            Update Division
          </MenuItem>
          {!row.isTreated && (
            <MenuItem onClick={() => {
              setVisitId(row.id);
              deleteForm.onTrue();
            }}>
              <Iconify color="error.main" icon="material-symbols:delete-outline" />
              Delete
            </MenuItem>
          )}
        </ActionPopover>
      ),
    },
  ];
