
import Box from '@mui/material/Box';
import { Card } from '@mui/material';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';

import { fromDatabaseWithTime } from 'src/utils/format-time';

import { useTreatment } from 'src/auth/context/management/treatment-context';

import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

export default function BriefVitalSign() {
    const { state } = useTreatment();

    // Extract vital signs data from state
    const patientVitalSignData = state?.data?.vitalSigns || [];

    // Table column definitions - simplified based on screenshot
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
        { id: 'checkAt', label: 'Check At' },
    ];

    return (
        <Card sx={{ mb: 3 }}>
            <Typography sx={{ p: 3 }} variant="h6">Vital Sign History</Typography>
            {patientVitalSignData.length > 0 ? (
                <TableContainer sx={{ maxHeight: 400, overflow: 'auto' }}>
                    <Scrollbar sx={{ height: '100%' }}>
                        <Table stickyHeader>
                            <TableHeadCustom headLabel={tableLabels} />
                            <TableBody>
                                {patientVitalSignData.map((row: any) => (
                                    <TableRow key={row.id.source || row.id}>
                                        <TableCell>{row.temperature}</TableCell>
                                        <TableCell>{row.weight.source || row.weight}</TableCell>
                                        <TableCell>{row.height.source || row.height}</TableCell>
                                        <TableCell>{row.bmi.source || row.bmi}</TableCell>
                                        <TableCell>{row.bpLeft}</TableCell>
                                        <TableCell>{row.bpRight}</TableCell>
                                        <TableCell>{row.pulse}</TableCell>
                                        <TableCell>{row.rr}</TableCell>
                                        <TableCell>{row.sao2}</TableCell>
                                        <TableCell>{fromDatabaseWithTime(row.createdAt)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Scrollbar>
                </TableContainer>
            ) : (
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        No vital signs recorded yet
                    </Typography>
                </Box>
            )}
        </Card>
    );
} 