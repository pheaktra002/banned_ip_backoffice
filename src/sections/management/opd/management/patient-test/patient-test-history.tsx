import dayjs from 'dayjs';
import { useState } from 'react';

import { Stack } from '@mui/system';
import {
  Table,
  Tooltip,
  TableRow,
  TableBody,
  TableCell,
  IconButton,
  Typography,
  TableContainer,
} from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { convertStringToArray } from 'src/utils/convert-string-to-arr';

import { useGetSWR } from 'src/api/treatment';
import { fetchPdf } from 'src/services/fetch-pdf.service';
import DatableColumnType from 'src/models/data-table-column';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';
import PdfViewerDialog from 'src/components/custom-dialog/pdf-dialog';

const PatientTestHistory = ({ patientId }: { patientId: string | undefined }) => {
  const pdfViewerDialog = useBoolean();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const { data } = useGetSWR(endpoints.laboratory.request.findByPatientId(patientId ?? ''));
  const patientTestHistory = data?.data;

  const handleViewPdf = (endpoint: string) => {
    fetchPdf(endpoint, (url: string) => {
      setPdfUrl(url);
      pdfViewerDialog.onTrue();
    });
  };

  const cols: DatableColumnType[] = [
    {
      name: 'hospitalName',
      id: 'hospital_name',
      label: 'Hospital',
    },
    { name: 'priority', id: 'priority', label: 'Priority' },
    // {
    //   name: 'requestType',
    //   id: 'request_type',
    //   label: 'Request Type',
    // },
    {
      name: 'locationRequest',
      id: 'location_request',
      label: 'Location',
    },
    {
      name: 'allTestRequested',
      id: 'all_test_requested',
      label: 'Tests Requested',
    },
    { name: 'status', id: 'status', label: 'Status' },
    {
      name: 'requestDate',
      id: 'request_date',
      label: 'Request Date',
    },
    {
      name: 'viewPdf',
      id: 'view_pdf',
      label: 'View Pdf',
    },
  ];

  return (
    <>
      <TableContainer sx={{ overflow: 'unset' }}>
        <Scrollbar>
          <Table sx={{ minWidth: 1000 }}>
            <TableHeadCustom headLabel={cols} />

            <TableBody>
              {patientTestHistory && patientTestHistory.length > 0 ? (
                patientTestHistory.map((row: any, index: number) => {
                  const strList = row.allTestRequested ?? '';
                  const arrList = convertStringToArray(strList);

                  return (
                    <TableRow key={index}>
                      <TableCell>{row.hospitalName}</TableCell>
                      <TableCell>{row.priority}</TableCell>
                      <TableCell>{row.requestDocName}</TableCell>
                      <TableCell>{row.locationRequest}</TableCell>
                      <TableCell>
                        {!arrList.length ? (
                          <Typography color="error" variant="body2">
                            N/A
                          </Typography>
                        ) : (
                          arrList.map((item, idx) => (
                            <Stack key={idx} display="contents">
                              <Label sx={{ m: 0.2 }} color="default" variant="soft">
                                {item}
                              </Label>
                            </Stack>
                          ))
                        )}
                      </TableCell>
                      <TableCell>{row.status}</TableCell>
                      <TableCell>{dayjs(row.requestDate).format('YYYY-MM-DD')}</TableCell>
                      <TableCell>
                        <Tooltip title="View Results" placement="top" arrow>
                          <IconButton
                            onClick={() =>
                              handleViewPdf(endpoints.laboratory.requestResult.pdf(row.id))
                            }
                            size="small"
                          >
                            <Iconify icon="line-md:circle-to-confirm-circle-transition" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={10} align="center">
                    No request test history
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      <PdfViewerDialog
        open={pdfViewerDialog.value}
        onClose={pdfViewerDialog.onFalse}
        pdfUrl={pdfUrl}
      />
    </>
  );
};

export default PatientTestHistory;
