import { enqueueSnackbar } from 'notistack';
import { useMemo, useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import { Card } from '@mui/material';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { deleteApi } from 'src/api/api-form';
import { DiagnosisDTO } from 'src/models/treatment/diagnosis-dto';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';
import MyModal from 'src/components/customize/my-modal';
import DeleteModal from 'src/components/customize/delete-modal';

import BriefDiagnosisForm from '../form/brief-diagnosis-form';

interface TableLabel {
  id: string;
  label: string;
}

export default function BriefDiagnosis() {
  const { state, refreshData } = useTreatment();
  const { data, loading, error } = state;

  const openForm = useBoolean(false);
  const deleteForm = useBoolean(false);
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DiagnosisDTO | null>(null);

  // Extract data from state with useMemo to prevent dependency issues
  const diagnosisData = useMemo(() => data?.diagnosis || [], [data?.diagnosis]);
  const visitId = useMemo(() => data?.visit?.id || '', [data?.visit?.id]);

  // Table column definitions
  const tableLabels: TableLabel[] = [
    { id: 'diagnosisName', label: 'Diagnosis Name' },
    { id: 'diagnosisCode', label: 'Diagnosis Code' },
    { id: 'diagnosisGroup', label: 'Diagnosis Group' },
    { id: 'description', label: 'Description' },
    { id: 'actions', label: 'Actions' },
  ];

  // Open the form to add a new diagnosis
  const handleAddNew = useCallback(() => {
    setCurrentDiagnosis(null);
    openForm.onTrue();
  }, [openForm]);

  const handleDelete = async () => {
    if (!currentDiagnosis) return;

    try {
      const res = await deleteApi(endpoints.treatmentDiagnosis.delete(currentDiagnosis?.id));

      enqueueSnackbar('Deleted successfully', {
        variant: res.success ? 'success' : 'warning',
      });
    } catch (e) {
      enqueueSnackbar(
        `Error: ${e?.response?.data?.message || e?.message || 'Something went wrong'}`,
        { variant: 'error' }
      );
    }
    refreshData();
    deleteForm.onFalse();
  };

  // Loading state
  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 2 }}>
        <Typography variant="body2">Loading diagnosis data...</Typography>
      </Box>
    );
  }

  // Error state
  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 2 }}>
        <Typography variant="body2" color="error">
          Error loading diagnosis: {error}
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2 }}>
          <Typography variant="h6">Treatment Diagnosis</Typography>
          <Button
            color="inherit"
            variant="contained"
            startIcon={<Iconify icon="material-symbols:add" />}
            onClick={handleAddNew}
            disabled={!visitId}
          >
            Add Diagnosis
          </Button>
        </Stack>

        {diagnosisData.length > 0 ? (
          <TableContainer>
            <Scrollbar>
              <Table>
                <TableHeadCustom headLabel={tableLabels} />

                <TableBody>
                  {diagnosisData.map((diagnosis: DiagnosisDTO) => (
                    <TableRow key={diagnosis.id || diagnosis.diagnosisCode}>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {diagnosis.diagnosisName?.trim()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="primary">
                          {diagnosis.diagnosisCode}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{diagnosis.diagnosisGroup}</Typography>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 200 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                          title={diagnosis.description?.trim()}
                        >
                          {diagnosis.description?.trim()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton
                            color="error"
                            onClick={() => {
                              setCurrentDiagnosis(diagnosis);
                              deleteForm.onTrue();
                            }}
                            size="small"
                            title="Delete diagnosis"
                          >
                            <Iconify sx={{ color: 'error.main' }} icon="solar:trash-bin-trash-bold" />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Scrollbar>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Iconify
              icon="medical-icon:i-clinical-fe"
              sx={{
                width: 64,
                height: 64,
                color: 'text.disabled',
                mb: 2,
              }}
            />
            <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
              No Diagnosis Added
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Click Add Diagnosis to start documenting patient conditions
            </Typography>
          </Box>
        )}
      </Card>

      <MyModal width="lg" hookBoolean={openForm}>
        <BriefDiagnosisForm visitId={visitId} onSuccess={refreshData} />
      </MyModal>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        onDelete={handleDelete}
        boolHook={deleteForm}
        btnText={currentDiagnosis?.diagnosisName?.trim() || 'this diagnosis'}
        title="Delete Diagnosis"
        content={`Are you sure you want to delete "${currentDiagnosis?.diagnosisName?.trim()}"? This action cannot be undone.`}
      />
    </>
  );
}
