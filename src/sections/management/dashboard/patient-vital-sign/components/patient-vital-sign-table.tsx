import {
    Table,
    TableRow,
    TableBody,
    TableCell,
    TableHead,
    ListItemText,
} from '@mui/material';

import { fTime, fromDatabase } from 'src/utils/format-time';

import { useAgeFormatter } from '../../patient-visit/hooks';
import { PatientVitalSign } from '../types/patient-vital-sign.types';

interface PatientVitalSignTableProps {
    data: PatientVitalSign[];
}

// Helper function to format BMI status
const getBMIStatus = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'warning' as const };
    if (bmi < 25) return { label: 'Normal', color: 'success' as const };
    if (bmi < 30) return { label: 'Overweight', color: 'warning' as const };
    return { label: 'Obese', color: 'error' as const };
};

// Helper function to format blood pressure
const formatBloodPressure = (left: string, right: string) => {
    const leftValue = left?.trim() || '';
    const rightValue = right?.trim() || '';

    if (leftValue && rightValue) {
        return `L: ${leftValue} / R: ${rightValue}`;
    }
    if (rightValue) {
        return `R: ${rightValue}`;
    }
    if (leftValue) {
        return `L: ${leftValue}`;
    }
    return '-';
};

// Component to handle individual row rendering
const PatientVitalSignRow = ({ vitalSign, index }: { vitalSign: PatientVitalSign; index: number }) => {
    const bmiStatus = getBMIStatus(vitalSign.bmi);
    const ageFormat = useAgeFormatter(vitalSign.age);

    return (
        <TableRow
            key={vitalSign.patient_code || index}
            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
        >
            <TableCell component="th" scope="row">
                {index + 1}
            </TableCell>
            <TableCell component="th" scope="row">
                <ListItemText
                    primary={vitalSign.patient_name}
                    secondary={vitalSign.patient_code}
                    primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                    secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                    }}
                />
            </TableCell>
            <TableCell>{vitalSign.gender || '-'}</TableCell>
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
            <TableCell>
                <ListItemText
                    primary={fromDatabase(vitalSign.check_in_date)}
                    secondary={fTime(vitalSign.check_in_date)}
                    primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                    secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                    }}
                />
            </TableCell>
            <TableCell align="center">
                {vitalSign.weight ? `${vitalSign.weight} kg` : '-'}
            </TableCell>
            <TableCell align="center">
                {vitalSign.height ? `${vitalSign.height} cm` : '-'}
            </TableCell>
            <TableCell align="center">
                <ListItemText
                    primary={vitalSign.bmi ? vitalSign.bmi.toFixed(1) : '-'}
                    secondary={vitalSign.bmi ? bmiStatus.label : ''}
                    primaryTypographyProps={{ typography: 'body2', fontWeight: 'medium' }}
                    secondaryTypographyProps={{
                        component: 'span',
                        typography: 'caption',
                        color: vitalSign.bmi ? `${bmiStatus.color}.main` : 'text.secondary',
                    }}
                />
            </TableCell>
            <TableCell align="center">
                {vitalSign.temperature ? `${vitalSign.temperature}°C` : '-'}
            </TableCell>
            <TableCell align="center">
                {formatBloodPressure(vitalSign.bp_left, vitalSign.bp_right)}
            </TableCell>
            <TableCell align="center">
                {vitalSign.pulse ? `${vitalSign.pulse} bpm` : '-'}
            </TableCell>
            <TableCell align="center">
                {vitalSign.rr ? `${vitalSign.rr}/min` : '-'}
            </TableCell>
            <TableCell align="center">
                {vitalSign.sao2 ? `${vitalSign.sao2}%` : '-'}
            </TableCell>
            <TableCell>
                {vitalSign.chief_complaint || '-'}
            </TableCell>
            <TableCell>
                {vitalSign.created_by || '-'}
            </TableCell>
        </TableRow>
    );
};

const PatientVitalSignTable = ({ data }: PatientVitalSignTableProps) => (
    <Table aria-label="patient vital signs table">
        <TableHead>
            <TableRow sx={{ backgroundColor: 'grey.50' }}>
                <TableCell>No</TableCell>
                <TableCell>Patient</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Age</TableCell>
                <TableCell>Check-in</TableCell>
                <TableCell align="center">Weight</TableCell>
                <TableCell align="center">Height</TableCell>
                <TableCell align="center">BMI</TableCell>
                <TableCell align="center">Temperature</TableCell>
                <TableCell align="center">Blood Pressure</TableCell>
                <TableCell align="center">Pulse</TableCell>
                <TableCell align="center">RR</TableCell>
                <TableCell align="center">SpO2</TableCell>
                <TableCell>Chief Complaint</TableCell>
                <TableCell>Created By</TableCell>
            </TableRow>
        </TableHead>
        <TableBody>
            {data.map((vitalSign, index) => (
                <PatientVitalSignRow key={vitalSign.patient_code || index} vitalSign={vitalSign} index={index} />
            ))}
        </TableBody>
    </Table>
);

export default PatientVitalSignTable; 