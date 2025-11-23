import { ListItemText } from '@mui/material';

import { fTime, fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';

import ActionPopover from 'src/components/customize/action-popover';

interface PatientReminderTableColumnsProps {
  onEdit: (row: any) => void;
  onDelete: (row: any) => void;
}

export const getPatientReminderColumns = ({
  onEdit,
  onDelete,
}: PatientReminderTableColumnsProps): DatableColumnType[] => [
    {
      name: 'patientCode',
      id: 'patient_code',
      label: 'Patient Code',
      searchable: true,
      orderable: true,
    },
    {
      name: 'patientName',
      id: 'patient_name',
      label: 'Patient Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'reminderTo',
      id: 'reminder_to',
      label: 'Reminder To',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => <span>{row.reminderTo}</span>,
    },
    {
      name: 'reminderDateTime',
      id: 'reminder_date_time',
      label: 'Reminder Date & Time',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: any }) => (
        <ListItemText
          primary={fromDatabase(row.reminderDateTime)}
          secondary={fTime(row.reminderDateTime)}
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
      name: 'remark',
      id: 'remark',
      label: 'Remark',
      searchable: false,
      orderable: false,
    },
    {
      name: 'inputBy',
      id: 'input_by',
      label: 'Input By',
      searchable: false,
      orderable: false,
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: any }) => (
        <ActionPopover
          onEdit={() => onEdit(row)}
          onDelete={() => onDelete(row)}
        />
      ),
    },
  ]; 