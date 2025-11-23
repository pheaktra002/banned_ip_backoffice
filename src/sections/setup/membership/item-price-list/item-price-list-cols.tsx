import { Stack } from '@mui/system';
import { Chip, Typography } from '@mui/material';

import DatableColumnType from 'src/models/data-table-column';

import ActionPopover from 'src/components/customize/action-popover';

import { ItemPriceListType } from '../types';

export const getItemPriceListCols = (
  openForm: { onTrue: () => void },
  deleteForm: { onTrue: () => void },
  setCurrentData: (data: any) => void
): DatableColumnType[] => [
    {
      name: 'itemName',
      id: 'item_name',
      label: 'Item Name',
      searchable: true,
      orderable: false,
    },
    {
      name: 'itemCategory',
      id: 'item_category',
      label: 'Item Category',
      searchable: false,
      orderable: false,
    },
    {
      name: 'fullPrice',
      id: 'full_price',
      label: 'Full Price',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: ItemPriceListType }) => (
        <Typography>${row.fullPrice?.toFixed(2) || '0.00'}</Typography>
      ),
    },
    {
      name: 'averageCost',
      id: 'average_cost',
      label: 'Cost',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: ItemPriceListType }) => (
        <Typography>${row.averageCost?.toFixed(2) || '0.00'}</Typography>
      ),
    },
    {
      name: 'membershipPrices',
      id: 'membership_prices',
      label: 'Membership Prices',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: ItemPriceListType }) => {
        const pricesData = row.membershipPrices;

        if (Array.isArray(pricesData) && pricesData.length > 0) {
          return (
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {pricesData.map((priceInfo: any, index: number) => {
                if (
                  priceInfo &&
                  typeof priceInfo.membershipName !== 'undefined' &&
                  typeof priceInfo.price !== 'undefined'
                ) {
                  return (
                    <Chip
                      key={index}
                      label={
                        <span
                          style={{ fontWeight: 'bold' }}
                        >{`${priceInfo.membershipName}: $${priceInfo.price}`}</span>
                      }
                      color="primary"
                      size="small"
                      variant="soft"
                      sx={{
                        pointerEvents: 'none',
                      }}
                    />
                  );
                }
                return (
                  <Chip
                    key={index}
                    label={
                      <Typography fontWeight="bold" fontSize="small">
                        Invalid price entry
                      </Typography>
                    }
                    color="error"
                    variant="soft"
                    sx={{
                      pointerEvents: 'none',
                    }}
                  />
                );
              })}
            </Stack>
          );
        }

        if (pricesData && typeof pricesData === 'object' && !Array.isArray(pricesData)) {
          const { membershipName, price } = pricesData;
          if (typeof membershipName !== 'undefined' && typeof price !== 'undefined') {
            return <Chip label={`${membershipName}: $${price}`} color="primary" variant="soft" />;
          }
          return (
            <Typography color="error" variant="body2">
              Invalid price data
            </Typography>
          );
        }

        return (
          <Typography variant="body2" color="text.secondary">
            N/A
          </Typography>
        );
      },
    },
    {
      name: 'action',
      id: 'action',
      label: 'Action',
      Render: ({ row }: { row: ItemPriceListType }) => (
        <ActionPopover
          onEdit={() => {
            openForm.onTrue();
            setCurrentData(row);
          }}
          onDelete={() => {
            deleteForm.onTrue();
            setCurrentData(row);
          }}
        />
      ),
    },
  ];
