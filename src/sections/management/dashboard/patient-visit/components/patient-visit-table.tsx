import {
  Chip,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  ListItemText,
} from '@mui/material';

import { fTime, fromDatabase } from 'src/utils/format-time';

import { PatientVisit } from '../types/patient-visit.types';
import { useAgeFormatter, useDurationCalculator } from '../hooks';

interface PatientVisitTableProps {
  data: PatientVisit[];
}

// Component to handle individual row rendering
const PatientVisitRow = ({ visit, index }: { visit: PatientVisit; index: number }) => {
  const ageFormat = useAgeFormatter(visit.age);
  const duration = useDurationCalculator(visit.check_in_date, visit.check_out_date);

  return (
    <TableRow
      key={visit.patient_code || index}
      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
    >
      <TableCell component="th" scope="row">
        {index + 1}
      </TableCell>
      <TableCell>
        <ListItemText
          primary={visit.patient_name}
          secondary={visit.patient_code}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      </TableCell>
      <TableCell>{visit.gender || '-'}</TableCell>
      <TableCell>
        <ListItemText
          primary={ageFormat.primary}
          secondary={ageFormat.secondary}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      </TableCell>
      <TableCell>{visit.doctor_name || '-'}</TableCell>
      <TableCell>
        <ListItemText
          primary={fromDatabase(visit.check_in_date)}
          secondary={fTime(visit.check_in_date)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      </TableCell>
      <TableCell>{duration}</TableCell>
      <TableCell>
        <ListItemText
          primary={visit.check_out_date ? fromDatabase(visit.check_out_date) : '-'}
          secondary={visit.check_out_date ? fTime(visit.check_out_date) : '-'}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      </TableCell>
      <TableCell>{visit.clinic_name || '-'}</TableCell>
      <TableCell>{visit.patient_complaint || '-'}</TableCell>
      <TableCell>{visit.progress_note || '-'}</TableCell>
      <TableCell>{visit.occupation || '-'}</TableCell>
      <TableCell align="center">
        <Chip
          label={<span style={{ fontWeight: 'bold' }}>{visit.is_vital_sign ? 'Yes' : 'No'}</span>}
          color={visit.is_vital_sign ? 'success' : 'error'}
          size="small"
          variant="soft"
          sx={{ pointerEvents: 'none' }}
        />
      </TableCell>
      <TableCell>{visit.membership_type || '-'}</TableCell>
    </TableRow>
  );
};

const PatientVisitTable = ({ data }: PatientVisitTableProps) => (
  <Table aria-label="patient visits table">
    <TableHead>
      <TableRow sx={{ backgroundColor: 'grey.50' }}>
        <TableCell>No</TableCell>
        <TableCell>Patient</TableCell>
        <TableCell>Gender</TableCell>
        <TableCell>Age</TableCell>
        <TableCell>Doctor</TableCell>
        <TableCell>Check-in</TableCell>
        <TableCell>Duration</TableCell>
        <TableCell>Check-out</TableCell>
        <TableCell>Clinic</TableCell>
        <TableCell>Complaint</TableCell>
        <TableCell>Progress Note</TableCell>
        <TableCell>Occupation</TableCell>
        <TableCell align="center">Vital Sign</TableCell>
        <TableCell align="center">Membership</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {data.map((visit, index) => (
        <PatientVisitRow key={visit.patient_code || index} visit={visit} index={index} />
      ))}
    </TableBody>
  </Table>
);

export default PatientVisitTable;
