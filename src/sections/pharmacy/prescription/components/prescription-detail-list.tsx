import { Chip } from '@mui/material';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Card, { CardProps } from '@mui/material/Card';
import TableContainer from '@mui/material/TableContainer';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { TPrescriptionDetail } from 'src/types/treatment';

// ----------------------------------------------------------------------

type RowProps = Pick<
  TPrescriptionDetail,
  | 'id'
  | 'prescriptionId'
  | 'medicineId'
  | 'stockId'
  | 'medicineName'
  | 'campus'
  | 'unitPrice'
  | 'quantity'
  | 'note'
  | 'usage'
  | 'takeMorning'
  | 'takeAfternoon'
  | 'takeEvening'
  | 'takeNight'
  | 'beforeMeal'
  | 'afterMeal'
  | 'untilFinish'
  | 'withMeal'
  | 'takeWhenNeed'
  | 'isDispensed'
  | 'isPaid'
  | 'isDispensedOutside'
>;

interface Props extends CardProps {
  title?: string;
  subheader?: string;
  tableLabels: any;
}

export default function PrescriptionDetailList({ title, subheader, tableLabels, ...other }: Props) {
  const { state } = useTreatment();
  const patientMedicineData = state?.data?.prescription?.prescriptionDetails || [];

  // Filter to only show rows where isDispensedOutside is false
  const filteredData = patientMedicineData.filter((row: any) => row.isDispensedOutside !== true);

  console.log('patientMedicineData', patientMedicineData);
  console.log('filteredData', filteredData);

  return (
    <Card {...other}>
      <TableContainer sx={{ overflow: 'unset' }}>
        <Scrollbar>
          <Table sx={{ minWidth: 680 }}>
            <TableHeadCustom headLabel={tableLabels} />

            <TableBody>
              {filteredData?.map((row: any) => (
                <PatientMedicineRow key={row.id} row={row} />
              ))}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>
    </Card>
  );
}

type PatientMedicineRowProps = {
  row: RowProps;
};

function PatientMedicineRow({ row }: PatientMedicineRowProps) {
  return (
    <TableRow>
      <TableCell>{row.medicineName}</TableCell>
      <TableCell>{row.takeMorning}</TableCell>
      <TableCell>{row.takeAfternoon}</TableCell>
      <TableCell>{row.takeEvening}</TableCell>
      <TableCell>{row.takeNight}</TableCell>
      <TableCell>{row.quantity}</TableCell>
      <TableCell>{row.campus}</TableCell>
      <TableCell>
        <Chip
          label={<span style={{ fontWeight: 'bold' }}>{row.isDispensed ? 'Dispensed' : 'Not Dispensed'}</span>}
          size="small"
          variant="soft"
          color={row.isDispensed ? 'success' : 'error'}
          sx={{ pointerEvents: 'none' }}
        />
      </TableCell>
      <TableCell>
        <Chip
          label={<span style={{ fontWeight: 'bold' }}>{row.isPaid ? 'Yes' : 'No'}</span>}
          size="small"
          variant="soft"
          color={row.isPaid ? 'success' : 'error'}
          sx={{ pointerEvents: 'none' }}
        />
      </TableCell>
      <TableCell>{row.note}</TableCell>
    </TableRow>
  );
}
