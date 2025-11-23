


import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import { Chip, Typography } from '@mui/material';
import CardHeader from '@mui/material/CardHeader';
import Card, { CardProps } from '@mui/material/Card';
import TableContainer from '@mui/material/TableContainer';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { PatientMedicineRow } from './patient-medicine-row';

interface Props extends CardProps {
  isDispensed: boolean;
  prescriptionNumber: string;
  handleAddMedicine: () => void;
  handleEditMedicine: (medicineData: any) => void;
}

export default function ListPatientMedicine({
  isDispensed,
  prescriptionNumber,
  handleAddMedicine,
  handleEditMedicine,
  ...other
}: Props) {
  const { state, refreshData } = useTreatment();
  const patientMedicineData = state?.data?.prescription?.prescriptionDetails || [];
  const prescriptionId = state?.data?.prescription?.id;

  const tableLabels = [
    { id: 'medicineName', label: 'Medicine Name' },
    { id: 'medicineForm', label: 'Form' },
    { id: 'campus', label: 'Campus' },
    { id: 'takeMorning', label: 'Morning' },
    { id: 'takeAfternoon', label: 'Afternoon' },
    { id: 'takeEvening', label: 'Evening' },
    { id: 'takeNight', label: 'Night' },
    { id: 'quantity', label: 'Quantity' },
    { id: 'status', label: 'Status' },
    { id: 'dispenseOutside', label: 'Dispense Outside' },
    { id: 'note', label: 'Note' },
    { id: 'actions', label: 'Actions' }
  ];

  return (
    <Card {...other}>
      <CardHeader
        title={`Prescription Number: ${prescriptionNumber}`}
        subheader={
          isDispensed ? (
            <Chip
              label={
                <Typography fontWeight="bold" fontSize="small">
                  Dispensed
                </Typography>
              }
              color="success"
              size="small"
              variant="soft"
            />
          ) : undefined
        }
        sx={{ mb: 3 }}
        action={
          <Button
            color="inherit"
            variant="contained"
            startIcon={<Iconify icon="material-symbols:add" />}
            onClick={handleAddMedicine}
          >
            Add Medicine
          </Button>
        }
      />

      <TableContainer sx={{ overflow: 'unset' }}>
        <Scrollbar>
          <Table sx={{ minWidth: 680 }}>
            <TableHeadCustom headLabel={tableLabels} />

            <TableBody>
              {patientMedicineData && patientMedicineData.length > 0 ? (
                patientMedicineData.map((row: any) => (
                  <PatientMedicineRow
                    key={row.id}
                    row={row}
                    prescriptionId={prescriptionId ? String(prescriptionId) : ''}
                    handleRefresh={refreshData}
                    handleEditMedicine={handleEditMedicine}
                  />
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={tableLabels.length} align="center">
                    <Typography variant="body2" color="text.secondary">
                      No medicine has been added
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>

          </Table>
        </Scrollbar>
      </TableContainer>
    </Card>
  );
}