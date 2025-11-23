
import Chip from '@mui/material/Chip';
import { Typography, ListItemText } from '@mui/material';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';
import { fTime, fromDatabase } from 'src/utils/format-time';

import DatableColumnType from 'src/models/data-table-column';

import MyContainer from 'src/components/customize/my-container';
import FilterHeader from 'src/components/async-data-table/filter-header';
import AsyncDataTable from 'src/components/async-data-table/async-data-table';


const StockTransactionIndex = () => {
  const PageName = 'Stock Transaction';

  // Define chip colors for each transaction type
  const chipColors: any = {
    STOCK_IN: 'success', // Stock In
    DISPENSARY: 'error', // Dispensary
    OTHER_DISPENSARY: 'secondary', // Other Dispensary
    TRANSFER: 'info', // Transfer
    ADJUSTMENT: 'warning', // Adjustment
    DISTRIBUTE: 'error', // Distribute
    OTHER_DISTRIBUTE: 'secondary', // Other Distribute
    TRANSFER_IN: 'success', // Transfer In
    TRANSFER_OUT: 'error', // Transfer Out
    UN_VALIDATED: 'default', // Un Validated
  };

  // Define chip labels
  const transactionTypeLabels: any = {
    STOCK_IN: 'Stock In',
    DISPENSARY: 'Dispensary',
    OTHER_DISPENSARY: 'Other Dispensary',
    TRANSFER: 'Transfer',
    ADJUSTMENT: 'Adjustment',
    DISTRIBUTE: 'Distribute',
    OTHER_DISTRIBUTE: 'Other Distribute',
    TRANSFER_IN: 'Transfer In',
    TRANSFER_OUT: 'Transfer Out',
    UN_VALIDATED: 'Un Validated',
  };

  const cols: DatableColumnType[] = [
    {
      name: 'medicineName', // response name
      id: 'medicine_name', // table field name
      label: 'Medicine Name',
      searchable: true,
      orderable: true,
    },
    {
      name: 'transactionType', // response name
      id: 'transaction_type', // table field name
      label: 'Transaction Type',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: [
        { id: 'STOCK_IN', text: 'Stock In' },
        { id: 'DISPENSARY', text: 'Dispensary' },
        { id: 'OTHER_DISPENSARY', text: 'Other Dispensary' },
        { id: 'TRANSFER', text: 'Transfer' },
        { id: 'ADJUSTMENT', text: 'Adjustment' },
        { id: 'DISTRIBUTE', text: 'Distribute' },
        { id: 'OTHER_DISTRIBUTE', text: 'Other Distribute' },
        { id: 'TRANSFER_IN', text: 'Transfer In' },
        { id: 'TRANSFER_OUT', text: 'Transfer Out' },
        { id: 'UN_VALIDATED', text: 'Un Validated' },
      ],
      Render: ({ row }: any) => {
        const { transactionType: type } = row;
        return (
          <Chip
            label={<span style={{ fontWeight: 'bold' }}>{transactionTypeLabels[type]}</span>}
            color={chipColors[type]}
            size="small"
            variant="soft"
          />
        );
      },
    },
    {
      name: 'quantity', // response name
      id: 'quantity', // table field name
      label: 'Quantity',
      searchable: false,
      orderable: true,
    },
    {
      name: 'campus',
      id: 'campus',
      label: 'Campus',
      searchable: false,
      orderable: true,
      Render: ({ row }: any) => {
        const { transactionType: type, campus } = row;

        const getCampusText = (c: string, t: string) => {
          if (!c) return '';
          return t === 'TRANSFER' ? `To ${c}` : `At ${campus}`;
        };

        return <Typography>{getCampusText(campus, type)}</Typography>;
      },
    },
    {
      name: 'createdAt', // response name
      id: 'created_at', // table field name
      label: 'Created At',
      searchable: true,
      orderable: true,
      datatype: 'date',
      Render: ({ row }: { row: any }) => (
        <ListItemText
          primary={fromDatabase(row.createdAt)}
          secondary={fTime(row.createdAt)}
          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
          secondaryTypographyProps={{
            mt: 0.5,
            component: 'span',
            typography: 'caption',
          }}
        />
      ),
    },
  ];

  return (
    <MyContainer
      title={PageName}
      path={paths.report.stockTransaction}
    >
      <AsyncDataTable
        dataUrl={`${endpoints.report.stockTransaction.list}`}
        columns={cols}
        autoIndex
        FilterComponent={FilterHeader}
        refreshPage={false}
      />
    </MyContainer>
  );
};

export default StockTransactionIndex;
