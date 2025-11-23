import { Box, Chip, Typography } from '@mui/material';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { useLookup } from 'src/api/lookup/use-lookup';
import DatableColumnType from 'src/models/data-table-column';

import Iconify from 'src/components/iconify';

import { ItemType } from 'src/types/item-type';

import { STATUS_CONFIG } from './status-config';

export const useGetTableColumns = (): DatableColumnType[] => {
  const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
  const listCampus = Array.isArray(lookupCampus?.data) ? lookupCampus.data : [];
  const campusOptions = listCampus.map((campus) => ({
    id: campus.name,
    text: campus.name,
  }));

  return [
    {
      name: 'brandName',
      id: 'm.brand_name',
      label: 'Brand Name',
      searchable: true,
      orderable: true,
      Render: ({ row }: { row: any }) => (
        <Typography variant="subtitle2" noWrap>
          {row.brandName}
        </Typography>
      ),
    },
    {
      name: 'campus',
      id: 'ms.campus',
      label: 'Campus',
      searchable: true,
      orderable: true,
      datatype: 'select',
      selectArray: campusOptions,
    },
    {
      name: 'itemType',
      id: 'ms.item_type',
      label: 'Item Type',
      searchable: false,
      orderable: false,
      datatype: 'select',
      selectArray: [
        {
          id: ItemType.PHARMACY,
          text: 'Pharmacy',
        },
        {
          id: ItemType.LABORATORY_MATERIAL,
          text: 'Laboratory',
        },
      ],
    },
    {
      name: 'strength',
      id: 'strength',
      label: 'Strength',
      searchable: false,
      orderable: false,
    },
    {
      name: 'validStock',
      id: 'valid_stock',
      label: 'Valid Stock',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => {
        const isOutOfStock = row.validStock === 0;
        const isLowStock = row.validStock > 0 && row.validStock < row.minStock;

        const getColor = () => {
          if (isOutOfStock) return 'error.main';
          if (isLowStock) return 'warning.main';
          return 'text.primary';
        };

        return (
          <Typography
            variant="body2"
            sx={{
              fontWeight: isOutOfStock || isLowStock ? 'bold' : 'normal',
              color: getColor(),
            }}
          >
            {row.validStock}
            {isLowStock && (
              <Box component="span" sx={{ ml: 0.5 }}>
                <Iconify
                  icon="mdi:alert"
                  width={16}
                  sx={{
                    verticalAlign: 'middle',
                    color: 'warning.main',
                  }}
                />
              </Box>
            )}
          </Typography>
        );
      },
    },
    {
      name: 'expiredStock',
      id: 'expired_stock',
      label: 'Expired Stock',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => {
        const hasExpired = row.expiredStock > 0;

        return (
          <Typography
            variant="body2"
            sx={{
              fontWeight: hasExpired ? 'bold' : 'normal',
              color: hasExpired ? 'error.main' : 'text.primary',
            }}
          >
            {row.expiredStock}
            {hasExpired && (
              <Box component="span" sx={{ ml: 0.5 }}>
                <Iconify
                  icon="mdi:alert-circle"
                  width={16}
                  sx={{
                    verticalAlign: 'middle',
                    color: 'error.main',
                  }}
                />
              </Box>
            )}
          </Typography>
        );
      },
    },
    {
      name: 'totalStock',
      id: 'total_stock',
      label: 'Total Stock',
      searchable: false,
      orderable: false,
    },
    {
      name: 'nearestExpiration',
      id: 'nearest_expiration',
      label: 'Nearest Expiration',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => {
        if (!row.nearestExpiration) return '-';

        const formattedDate = fromDatabase(row.nearestExpiration);
        const expirationDate = new Date(row.nearestExpiration);
        const today = new Date();
        const daysUntilExpiration = Math.ceil(
          (expirationDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        const isExpiringSoon = daysUntilExpiration <= 30 && daysUntilExpiration > 0;

        return (
          <Box>
            <Typography
              variant="body2"
              sx={{
                fontWeight: isExpiringSoon ? 'bold' : 'normal',
                color: isExpiringSoon ? 'warning.main' : 'text.primary',
              }}
            >
              {formattedDate}
            </Typography>

            {isExpiringSoon && (
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  color: 'warning.main',
                  fontWeight: 'bold',
                }}
              >
                {daysUntilExpiration} days left
              </Typography>
            )}
          </Box>
        );
      },
    },
    {
      name: 'furthestExpiration',
      id: 'furthest_expiration',
      label: 'Furthest Expiration',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) =>
        row.furthestExpiration ? fromDatabase(row.furthestExpiration) : '-',
    },
    {
      name: 'minStock',
      id: 'min_stock',
      label: 'Min Stock',
      searchable: false,
      orderable: false,
    },
    {
      name: 'status',
      id: 'status',
      label: 'Status',
      searchable: false,
      orderable: false,
      Render: ({ row }: { row: any }) => {
        const config = STATUS_CONFIG[row.status as keyof typeof STATUS_CONFIG] || {
          color: 'default',
          icon: 'mdi:information',
        };

        return (
          <Chip
            label={<span style={{ fontWeight: 'bold' }}>{row.status}</span>}
            color={config.color}
            size="small"
            variant="soft"
            sx={{ borderWidth: 1.5, pointerEvents: 'none' }}
          />
        );
      },
    },
  ];
};
