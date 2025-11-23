import React from 'react';

import { PersonOutlined, Inventory2Outlined, CalendarTodayOutlined } from '@mui/icons-material';
import {
  Box,
  Card,
  Chip,
  alpha,
  Avatar,
  Divider,
  useTheme,
  Typography,
  CardContent,
} from '@mui/material';

import { fDateTime } from 'src/utils/format-time';

import { StockAdjustmentStatus } from '../types';

export function getStatusColor(status: StockAdjustmentStatus | string) {
  switch (status) {
    case StockAdjustmentStatus.APPROVED:
    case 'APPROVED':
      return 'success';
    case StockAdjustmentStatus.PROCESSING:
    case 'PROCESSING':
      return 'warning';
    case StockAdjustmentStatus.REJECTED:
    case 'REJECTED':
      return 'error';
    case StockAdjustmentStatus.REQUESTED:
    case 'REQUESTED':
      return 'info';
    default:
      return 'default';
  }
}

interface StockAdjustmentInfoCardProps {
  stockAdjustment: {
    status: string;
    reason: string;
    unit: string;
    campus?: string;
    requestedBy: string;
    requestedAt?: string;
  };
  showTitle?: boolean;
  cardProps?: any;
}

const StockAdjustmentInfoCard = ({
  stockAdjustment,
  showTitle = true,
  cardProps = {},
}: StockAdjustmentInfoCardProps) => {
  const theme = useTheme();

  const defaultCardProps = {
    sx: {
      height: 'fit-content',
      background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.primary.main, 0.02)} 100%)`,
      ...cardProps.sx,
    },
  };

  return (
    <Card {...defaultCardProps}>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        {showTitle && (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: { xs: 1.5, sm: 2 },
                flexWrap: { xs: 'wrap', sm: 'nowrap' },
              }}
            >
              <Avatar
                sx={{
                  bgcolor: theme.palette.primary.main,
                  mr: { xs: 1.5, sm: 2 },
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                }}
              >
                <Inventory2Outlined sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }} />
              </Avatar>
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{ fontSize: { xs: '1.1rem', sm: '1.25rem' } }}
              >
                Request Information
              </Typography>
            </Box>
            <Divider sx={{ mb: { xs: 2, sm: 3 } }} />
          </>
        )}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 2, sm: 2.5, md: 3 },
            gridAutoFlow: { xs: 'row', md: 'row' },
          }}
        >
          {/* Status - spans full width on all screens */}
          <Box sx={{ gridColumn: { xs: '1', md: '1 / -1' } }}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                textTransform: 'uppercase',
                letterSpacing: 1,
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
              }}
            >
              Status
            </Typography>
            <Box sx={{ mt: 0.5 }}>
              <Chip
                label={<span style={{ fontWeight: 'bold' }}>{stockAdjustment.status}</span>}
                color={getStatusColor(stockAdjustment.status)}
                size="small"
                variant="soft"
                sx={{
                  fontWeight: 500,
                  fontSize: { xs: '0.7rem', sm: '0.75rem' },
                  height: { xs: 24, sm: 28 },
                  pointerEvents: 'none',
                }}
              />
            </Box>
          </Box>

          {/* Reason - spans full width on all screens */}
          <Box sx={{ gridColumn: { xs: '1', md: '1 / -1' } }}>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                textTransform: 'uppercase',
                letterSpacing: 1,
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
              }}
            >
              Reason
            </Typography>
            <Typography
              variant="body1"
              fontWeight={500}
              sx={{
                fontSize: { xs: '0.9rem', sm: '1rem' },
                wordBreak: 'break-word',
              }}
            >
              {stockAdjustment.reason}
            </Typography>
          </Box>

          {/* Unit - left column on desktop */}
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                textTransform: 'uppercase',
                letterSpacing: 1,
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
              }}
            >
              Unit
            </Typography>
            <Typography
              variant="body1"
              fontWeight={500}
              sx={{
                fontSize: { xs: '0.9rem', sm: '1rem' },
                wordBreak: 'break-word',
              }}
            >
              {stockAdjustment.unit}
            </Typography>
          </Box>

          {/* Campus - right column on desktop */}
          {stockAdjustment.campus && (
            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  fontSize: { xs: '0.7rem', sm: '0.75rem' },
                }}
              >
                Campus
              </Typography>
              <Typography
                variant="body1"
                fontWeight={500}
                sx={{
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  wordBreak: 'break-word',
                }}
              >
                {stockAdjustment.campus}
              </Typography>
            </Box>
          )}

          {/* Requested By - left column on desktop */}
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                textTransform: 'uppercase',
                letterSpacing: 1,
                fontSize: { xs: '0.7rem', sm: '0.75rem' },
              }}
            >
              Requested By
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5, flexWrap: 'wrap' }}>
              <PersonOutlined
                sx={{
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  mr: 1,
                  color: 'text.secondary',
                  flexShrink: 0,
                }}
              />
              <Typography
                variant="body1"
                fontWeight={500}
                sx={{
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  wordBreak: 'break-word',
                }}
              >
                {stockAdjustment.requestedBy}
              </Typography>
            </Box>
          </Box>

          {/* Requested At - right column on desktop */}
          {stockAdjustment.requestedAt && (
            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  fontSize: { xs: '0.7rem', sm: '0.75rem' },
                }}
              >
                Requested At
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5, flexWrap: 'wrap' }}>
                <CalendarTodayOutlined
                  sx={{
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                    mr: 1,
                    color: 'text.secondary',
                    flexShrink: 0,
                  }}
                />
                <Typography
                  variant="body1"
                  fontWeight={500}
                  sx={{
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                    wordBreak: 'break-word',
                  }}
                >
                  {fDateTime(stockAdjustment.requestedAt)}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StockAdjustmentInfoCard;
