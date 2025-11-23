import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Card, { CardProps } from '@mui/material/Card';
import TableContainer from '@mui/material/TableContainer';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { generalHandleError } from 'src/constants/constant-function';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';
import DeleteModal from 'src/components/customize/delete-modal';

import { IBgColor } from 'src/types/bg';
import { TTreatmentDiagnosisList } from 'src/types/treatment';

// ----------------------------------------------------------------------

type RowProps = Pick<
  TTreatmentDiagnosisList,
  'id' | 'diagnosisName' | 'diagnosisGroup' | 'diagnosisCode' | 'description'
>;

interface Props extends CardProps {
  title?: string;
  subheader?: string;
  tableData: any;
  tableLabels: any;
  handleRefresh: () => void;
  handleMoreActions: (action: string) => void;
}

export default function ListPatientDiagnosis({
  title,
  subheader,
  tableData,
  tableLabels,
  handleMoreActions,
  handleRefresh,
  ...other
}: Props) {
  // Check if data exists and has items
  const hasData = tableData && Array.isArray(tableData) && tableData.length > 0;

  return (
    <Card {...other}>
      <CardHeader
        title={title}
        subheader={subheader}
        sx={{ mb: 3 }}
        action={
          <Button
            color="inherit"
            variant="contained"
            startIcon={<Iconify icon="material-symbols:add" />}
            onClick={() => handleMoreActions('ADD_FOLLOWUP')}
          >
            Add
          </Button>
        }
      />

      {hasData ? (
        <TableContainer sx={{ overflow: 'unset' }}>
          <Scrollbar>
            <Table sx={{ minWidth: 680 }}>
              <TableHeadCustom headLabel={tableLabels} />

              <TableBody>
                {tableData.map((row: any) => (
                  <PatientDiagnosis key={row.id} row={row} handleRefresh={handleRefresh} />
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      ) : (
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5 }}>
            No diagnosis yet.
          </Typography>
        </Box>
      )}
    </Card>
  );
}

// ----------------------------------------------------------------------

type PatientDiagnosisProps = {
  row: RowProps;
  handleRefresh: () => void;
};

function PatientDiagnosis({ row, handleRefresh }: PatientDiagnosisProps) {
  const deleteForm = useBoolean();
  const snackBar = useBoolean(false);
  const [, setSnackBarBg] = useState<IBgColor>('success');
  const [setMessage] = useState<string>('');

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(endpoints.treatmentDiagnosis.delete(row.id));
      if (res?.success) {
        enqueueSnackbar('Successfully deleted.', { variant: 'success' });
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }
    handleRefresh();
    deleteForm.onFalse();
  };

  return (
    <>
      <TableRow>
        <TableCell>{row.diagnosisName}</TableCell>
        <TableCell>{row.diagnosisCode}</TableCell>
        <TableCell>{row.diagnosisGroup}</TableCell>

        <TableCell align="left" sx={{ pr: 1 }}>
          <IconButton color="error" onClick={deleteForm.onTrue}>
            <Iconify icon="solar:trash-bin-trash-bold" />
          </IconButton>
        </TableCell>
      </TableRow>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText={row.diagnosisName} />
    </>
  );
}
