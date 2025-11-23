import { Table, TableRow, TableHead, TableCell, TableBody, TableContainer } from '@mui/material';

import { VisitDTO } from 'src/models/treatment/visit-dto';

import Scrollbar from 'src/components/scrollbar';

import BriefTreatmentTableRow from './brief-treatment-table-row';

interface BriefTreatmentTableProps {
  data: VisitDTO[];
  searchQuery: string;
  currentTab: number;
}

const TABLE_HEADERS = [
  { label: 'Queue Number', key: 'queueNumber' },
  { label: 'Patient Code', key: 'patientCode' },
  { label: 'Patient Name', key: 'patientName' },
  { label: 'Gender', key: 'gender' },
  { label: 'Age', key: 'age' },
  { label: 'Hospital', key: 'hospital' },
  { label: 'Campus', key: 'campus' },
  { label: 'Doctor', key: 'doctor' },
  { label: 'Chief Complaint', key: 'chiefComplaint' },
  { label: 'Reason For Visit', key: 'reasonForVisit' },
  { label: 'Check In Date', key: 'checkInDate' },
  { label: 'Action', key: 'action' },
];

export default function BriefTreatmentTable({ data, searchQuery, currentTab }: BriefTreatmentTableProps) {
  const hasData = data && data.length > 0;

  const getEmptyMessage = () => {
    if (searchQuery) {
      return 'No patients found matching your search.';
    }
    return currentTab === 0 ? 'No patient visits waiting today.' : 'No treated patients today.';
  };

  return (
    <TableContainer sx={{ overflow: 'unset' }}>
      <Scrollbar>
        <Table>
          <TableHead>
            <TableRow>
              {TABLE_HEADERS.map((header) => (
                <TableCell key={header.key}>{header.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          {hasData ? (
            <TableBody>
              {data.map((row: VisitDTO) => (
                <BriefTreatmentTableRow key={row.id || row.patientCode} visit={row} />
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableRow>
                <TableCell colSpan={TABLE_HEADERS.length} align="center">
                  {getEmptyMessage()}
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </Scrollbar>
    </TableContainer>
  );
} 