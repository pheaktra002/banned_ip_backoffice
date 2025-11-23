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
import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { TTreatmentService } from 'src/types/treatment';

// ----------------------------------------------------------------------

type RowProps = TTreatmentService;

interface Props extends CardProps {
  title?: string;
  subheader?: string;
  tableData: any;
  handleMoreActions: (action: string) => void;
}

export default function ListTreatmentService({
  title,
  subheader,
  tableData,
  handleMoreActions,
  ...other
}: Props) {
  const { state, refreshData } = useTreatment();

  const patientServiceData = state?.data?.service || [];
  const hasData =
    patientServiceData && Array.isArray(patientServiceData) && patientServiceData.length > 0;

  const cols = [
    { id: 'serviceName', label: 'Service' },
    { id: 'quantity', label: 'Quantity' },
    { id: '', label: 'Actions' },
  ]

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
            onClick={() => handleMoreActions('ADD_SERVICE')}
          >
            Add Service
          </Button>
        }
      />

      {hasData ? (
        <TableContainer sx={{ overflow: 'unset' }}>
          <Scrollbar>
            <Table sx={{ minWidth: 680 }}>
              <TableHeadCustom headLabel={cols} />

              <TableBody>
                {patientServiceData.map((row: any) => (
                  <TreatmentServiceRow key={row.id} row={row} handleRefresh={refreshData} />
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      ) : (
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5 }}>
            No treatment services yet.
          </Typography>
        </Box>
      )}
    </Card>
  );
}

// ----------------------------------------------------------------------

type TreatmentServiceRowProps = {
  row: RowProps;
  handleRefresh: () => void;
};

function TreatmentServiceRow({ row, handleRefresh }: TreatmentServiceRowProps) {
  const deleteForm = useBoolean();
  const handleError = (text: string) => {
    enqueueSnackbar(text, { variant: 'error' });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.treatment.service}/${row.id}`);
      if (res?.success) {
        enqueueSnackbar('Successfully deleted.', { variant: 'success' });
        handleRefresh();
      } else {
        handleError(res?.message);
      }
    } catch (e) {
      handleError(e);
    }
    deleteForm.onFalse();
  };

  return (
    <TableRow>
      <TableCell>{row.serviceName}</TableCell>
      <TableCell>{row.quantity}</TableCell>

      <TableCell align="left" sx={{ pr: 1 }}>
        <IconButton color="error" onClick={handleDelete}>
          <Iconify icon="solar:trash-bin-trash-bold" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
}
