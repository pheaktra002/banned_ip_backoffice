import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';

import { Chip } from '@mui/material';
import ListItemText from '@mui/material/ListItemText';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fDate, fTime } from 'src/utils/format-time';

import { deleteApi } from 'src/api/api-form';
import DatableColumnType from 'src/models/data-table-column';
import { generalHandleError } from 'src/constants/constant-function';

import MyModal from 'src/components/customize/my-modal';
import ActionBtn from 'src/components/customize/action-btn';
import MyContainer from 'src/components/customize/my-container';
import DeleteModal from 'src/components/customize/delete-modal';
import ActionPopover from 'src/components/customize/action-popover';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';

import { IBgColor } from 'src/types/bg';

import StockAdjustmentForm from './form/StockAdjustmentForm';
import { getStatusColor } from './components/StockAdjustmentInfoCard';
import { isDraft, StockAdjustmentUnit, StockAdjustmentFields, StockAdjustmentStatus } from './types';

const StockAdjustmentIndex = () => {
  const [refreshPage, setRefreshPage] = useState(false);
  const navigate = useNavigate();
  const snackBar = useBoolean(false);
  const [snackBarBg, setSnackBarBg] = useState<IBgColor>('success');
  const openForm = useBoolean();
  const deleteForm = useBoolean();
  const PageName = 'Stock Adjustment';
  const [currentData, setCurrentData] = useState<any>(null);
  const [message, setMessage] = useState<string>('');

  const cols: DatableColumnType[] = [
    {
      name: 'campus', // response name
      id: 'campus', // table field name
      label: 'Campus',
      searchable: false,
      orderable: false,
    },
    {
      name: 'unit', // response name
      id: 'unit', // table field name
      label: 'Unit',
      searchable: false,
      orderable: false,
    },
    {
      name: 'status', // response name
      id: 'status', // table field name
      label: 'Status',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: Object.values(StockAdjustmentStatus).map((status) => ({
        id: status,
        text: status,
      })),
      Render: ({ row }: { row: StockAdjustmentFields }) => (
        <Chip
          label={<span style={{ fontWeight: 'bold' }}>{row.status}</span>}
          color={getStatusColor(row.status)}
          variant="soft"
          size="small"
          sx={{
            fontWeight: 500,
            fontSize: { xs: '0.7rem', sm: '0.75rem' },
            height: { xs: 24, sm: 28 },
            pointerEvents: 'none',
          }}
        />
      ),
    },
    {
      name: 'reason', // response name
      id: 'reason', // table field name
      label: 'Reason',
      searchable: false,
      orderable: false,
    },
    {
      name: 'requestedBy', // response name
      id: 'requested_by', // table field name
      label: 'Requested By',
      searchable: false,
      orderable: true,
    },
    {
      name: 'requestedAt', // response name
      id: 'requested_at', // table field name
      label: 'Requested At',
      searchable: false,
      orderable: true,
      Render: ({ row }: { row: StockAdjustmentFields }) => (
        <ListItemText
          primary={row.requestedAt ? fDate(row.requestedAt) : ''}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondary={row.requestedAt ? fTime(row.requestedAt) : ''}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: StockAdjustmentFields }) => (
        <ActionPopover
          {...(isDraft(row.status) && {
            onEdit: () => {
              openForm.onTrue();
              setCurrentData(row);
            },
            onDelete: () => {
              deleteForm.onTrue();
              setCurrentData(row);
            },
          })}
          onShow={() => {
            if (row.id) {
              navigate(`${paths.laboratory.stockAdjustment.detail(row.id)}`);
            }
          }}
        />
      ),
    },
  ];

  const doneSubmit = (data: StockAdjustmentFields) => {
    console.log('data done', data);
    setRefreshPage((prev) => !prev);

    if (data.id) {
      navigate(paths.laboratory.stockAdjustment.detail(data.id));
    }
  };

  const handleError = (text: string) => {
    generalHandleError({ setMessage, setSnackBarBg, snackBar, text });
  };

  const handleDelete = async () => {
    const url = endpoints.stockAdjustment.delete(currentData.id);

    const response = await deleteApi(url);

    if (response.success) {
      enqueueSnackbar(response.message, { variant: 'success' });
    } else {
      enqueueSnackbar(response.message, { variant: 'error' });
    }

    setRefreshPage((prev) => !prev);
    deleteForm.onFalse();
  };

  return (
    <>
      <MyContainer
        title={PageName}
        path={paths.laboratory.stockAdjustment.root}
        action={
          <ActionBtn
            title={`New ${PageName}`}
            onClick={() => {
              openForm.onTrue();
              setCurrentData(null);
            }}
            sIcon="mingcute:add-line"
          />
        }
        snackBar={snackBar}
        snackBarText={message}
        snackBarBg={snackBarBg}
      >
        <AsyncDataTable
          dataUrl={`${endpoints.stockAdjustment.list}`}
          columns={cols}
          autoIndex
          FilterComponent={FilterHeader}
          defaultFilterVals={[
            {
              propName: 'unit',
              value: StockAdjustmentUnit.LABORATORY,
              type: 'string',
            }
          ]}
          refreshPage={refreshPage}
        />
      </MyContainer>

      <MyModal
        width="sm"
        hookBoolean={openForm}
        formName={`${currentData ? 'Edit' : 'New'} ${PageName}`}
      >
        <StockAdjustmentForm
          onClose={openForm.onFalse}
          onDone={doneSubmit}
          formUrl={
            currentData?.id
              ? `${endpoints.stockAdjustment.update(currentData.id)}`
              : endpoints.stockAdjustment.store
          }
          onError={(text: string) => handleError(text)}
          currentEvent={currentData}
        />
      </MyModal>

      <DeleteModal onDelete={handleDelete} boolHook={deleteForm} btnText="Stock Adjustment" />
    </>
  );
};

export default StockAdjustmentIndex;
