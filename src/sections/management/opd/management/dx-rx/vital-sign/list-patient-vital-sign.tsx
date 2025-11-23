import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import CardHeader from '@mui/material/CardHeader';
import Card, { CardProps } from '@mui/material/Card';
import TableContainer from '@mui/material/TableContainer';

import { fromDatabaseWithTime } from 'src/utils/format-time';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { TPatientVitalSign } from 'src/types/treatment';

// ----------------------------------------------------------------------

type RowProps = Pick<
  TPatientVitalSign,
  | 'id'
  | 'visitId'
  | 'patientId'
  | 'weight'
  | 'height'
  | 'bmi'
  | 'bpLeft'
  | 'bpRight'
  | 'pulse'
  | 'rr'
  | 'sao2'
  | 'temperature'
  | 'chiefComplaint'
  | 'createdAt'
>;

interface Props extends CardProps {
  title?: string;
  subheader?: string;
  handleMoreActions: (action: string) => void;
}

export default function ListPatientVitalSign({
  title,
  subheader,
  handleMoreActions,
  ...other
}: Props) {
  const { state } = useTreatment();
  const patientVitalSignData = state?.data?.vitalSigns || [];

  const tableLabels = [
    { id: 'temperature', label: 'Temperature (Celcius)' },
    { id: 'weight', label: 'Weight (kg)' },
    { id: 'height', label: 'Height (cm)' },
    { id: 'bmi', label: 'BMI' },
    { id: 'bpLeft', label: 'BP Left' },
    { id: 'bpRight', label: 'BP Right' },
    { id: 'pulse', label: 'Pulse' },
    { id: 'rr', label: 'RR' },
    { id: 'sao2', label: 'SaO2' },
    { id: 'createdAt', label: 'Check At' },
  ];

  console.log('patientVitalSignData', patientVitalSignData);

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 3 }} />

      <TableContainer sx={{ overflow: 'unset' }}>
        <Scrollbar>
          <Table sx={{ minWidth: 680 }}>
            <TableHeadCustom headLabel={tableLabels} />

            <TableBody>
              {patientVitalSignData?.map((row: any) => (
                <PatientVitalSignRow key={row.id} row={row} />
              ))}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
    </Card>
  );
}

// ----------------------------------------------------------------------

type PatientVitalSignRowProps = {
  row: RowProps;
};

function PatientVitalSignRow({ row }: PatientVitalSignRowProps) {
  return (
    <TableRow>
      <TableCell>{row.temperature}</TableCell>
      <TableCell>{row.weight.toFixed(2)}</TableCell>
      <TableCell>{row.height.toFixed(2)}</TableCell>
      <TableCell>{row.bmi.toFixed(2)}</TableCell>
      <TableCell>{row.bpLeft}</TableCell>
      <TableCell>{row.bpRight}</TableCell>
      <TableCell>{row.pulse}</TableCell>
      <TableCell>{row.rr}</TableCell>
      <TableCell>{row.sao2}</TableCell>
      <TableCell>{fromDatabaseWithTime(row.createdAt)}</TableCell>
    </TableRow>
  );
}
