import { enqueueSnackbar } from 'notistack';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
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
import { fromDatabaseWithTime } from 'src/utils/format-time';

import { deleteApi } from 'src/api/api-form';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

import { TFollowUpList } from 'src/types/treatment';

// ----------------------------------------------------------------------

type RowProps = Pick<TFollowUpList, 'id' | 'note' | 'doctorName' | 'followUpDate'>;

interface Props extends CardProps {
  title?: string;
  subheader?: string;
  tableData: any;
  tableLabels: any;
  handleMoreActions: (action: string) => void;
}

export default function ListFollowUp({
  title,
  subheader,
  tableData,
  tableLabels,
  handleMoreActions,
  ...other
}: Props) {
  const { state, refreshData } = useTreatment();
  const followUpData = state?.data?.followup || [];

  // Check if data exists and has items
  const hasData = followUpData && Array.isArray(followUpData) && followUpData.length > 0;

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
                {followUpData.map((row: any) => (
                  <FollowupRow key={row.id} row={row} handleRefresh={refreshData} />
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>
      ) : (
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5 }}>
            No treatment follow-ups yet.
          </Typography>
        </Box>
      )}
    </Card>
  );
}

// ----------------------------------------------------------------------

type FollowupRowProps = {
  row: RowProps;
  handleRefresh: () => void;
};

function FollowupRow({ row, handleRefresh }: FollowupRowProps) {
  const popover = usePopover();
  const deleteForm = useBoolean();
  const handleError = (text: string) => {
    enqueueSnackbar(text, { variant: 'error' });
  };

  const handleDelete = async () => {
    try {
      const res = await deleteApi(`${endpoints.followUp.store}/${row.id}`);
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
    <>
      <TableRow>
        <TableCell>{fromDatabaseWithTime(row.followUpDate)}</TableCell>
        <TableCell>{row.note}</TableCell>
        <TableCell>{row.doctorName}</TableCell>

        <TableCell align="left" sx={{ pr: 1 }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      {true && (
        <CustomPopover
          open={popover.open}
          onClose={popover.onClose}
          arrow="right-top"
          sx={{ width: 160 }}
        >
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </CustomPopover>
      )}
    </>
  );
}
