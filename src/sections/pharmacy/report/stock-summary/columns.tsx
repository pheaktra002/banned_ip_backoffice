import { Box, Typography } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';

export const renderTransactionQuantity = (row: any) => {
  const isPositive = row.transactionQty > 0;
  const isNegative = row.transactionQty < 0;

  return (
    <Typography
      variant="body2"
      sx={{
        fontWeight: isPositive || isNegative ? 'bold' : 'normal',
        color: (() => {
          if (isPositive) return 'success.main';
          if (isNegative) return 'error.main';
          return 'text.primary';
        })(),
      }}
    >
      {row.transactionQty}
      {(isPositive || isNegative) && (
        <Box component="span" sx={{ ml: 0.5 }}>
          <Iconify
            icon={isPositive ? 'mdi:arrow-up' : 'mdi:arrow-down'}
            width={16}
            sx={{
              verticalAlign: 'middle',
              color: isPositive ? 'success.main' : 'error.main',
            }}
          />
        </Box>
      )}
    </Typography>
  );
};

export const renderClosingBalance = (row: any) => {
  const isDanger = row.closingBalance <= 0;
  const isWarning = row.closingBalance > 0 && row.closingBalance < 10;

  return (
    <Typography
      variant="body2"
      sx={{
        fontWeight: isDanger || isWarning ? 'bold' : 'normal',
        color: (() => {
          if (isDanger) return 'error.main';
          if (isWarning) return 'warning.main';
          return 'text.primary';
        })(),
      }}
    >
      {row.closingBalance}
      {(isDanger || isWarning) && (
        <Box component="span" sx={{ ml: 0.5 }}>
          <Iconify
            icon={isDanger ? 'mdi:alert-circle' : 'mdi:alert'}
            width={16}
            sx={{
              verticalAlign: 'middle',
              color: isDanger ? 'error.main' : 'warning.main',
            }}
          />
        </Box>
      )}
    </Typography>
  );
};

export const useGetColumns = (): DatableColumnType[] => {
  const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
  const listCampus = Array.isArray(lookupCampus?.data) ? lookupCampus.data : [];
  const campusOptions = listCampus.map((campus) => ({
    id: campus.name,
    text: campus.name,
  }));

  return [
    {
      name: 'startDate',
      id: 'start_date',
      label: 'Start Date',
      searchable: true,
      orderable: false,
      datatype: 'date',
      visible: false,
    },
    {
      name: 'endDate',
      id: 'end_date',
      label: 'End Date',
      searchable: true,
      orderable: false,
      datatype: 'date',
      visible: false,
    },
    {
      name: 'campus',
      id: 'campus',
      label: 'Campus',
      searchable: true,
      orderable: false,
      datatype: 'select',
      visible: false,
      selectArray: campusOptions,
    },
    {
      name: 'brandName',
      id: 'brand_name',
      label: 'Brand Name',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => (
        <Typography variant="subtitle2" noWrap>
          {row.brandName}
        </Typography>
      ),
    },
    {
      name: 'openingBalance',
      id: 'opening_balance',
      label: 'Opening Balance',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => (
        <Typography variant="body2">{row.openingBalance}</Typography>
      ),
    },
    {
      name: 'transactionQty',
      id: 'transaction_qty',
      label: 'Transaction Quantity',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => renderTransactionQuantity(row),
    },
    {
      name: 'closingBalance',
      id: 'closing_balance',
      label: 'Closing Balance',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => renderClosingBalance(row),
    },
  ];
};