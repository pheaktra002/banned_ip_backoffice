import dayjs, { Dayjs } from 'dayjs';
import { useMemo, ReactNode } from 'react';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Search as SearchIcon,
  FileDownload as DownloadIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import {
  Box,
  Card,
  Grid,
  Stack,
  Button,
  TextField,
  Typography,
  CardContent,
  CircularProgress,
} from '@mui/material';

import FilterSelect from '../../../sections/excel/components/excel-filter-select';


interface FilterOption {
  value: string | number;
  label: string;
}

export interface FilterField {
  key: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
  gridSize?: number; // Grid size for md breakpoint
  type?: 'text' | 'select';
  options?: FilterOption[];
}

interface DateRangeFilterProps {
  // Required props
  title: string;
  startDate: Date | null;
  endDate: Date | null;
  isLoading: boolean;
  isDownloading: boolean;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  onSearch: () => void;
  onDownload: () => void;

  // Optional props for additional fields
  additionalFields?: FilterField[];
  requireDateRange?: boolean; // If true, date range is required. If false, date range OR other fields is sufficient
  customValidation?: () => boolean; // Custom validation function
  showDownloadButton?: boolean; // Whether to show download button
  showSearchButton?: boolean; // Whether to show search button
  searchButtonText?: string;
  downloadButtonText?: string;
}

const DateRangeFilter = ({
  title,
  startDate,
  endDate,
  isLoading,
  isDownloading,
  onStartDateChange,
  onEndDateChange,
  onSearch,
  onDownload,
  additionalFields = [],
  requireDateRange = true,
  customValidation,
  showDownloadButton = true,
  showSearchButton = false,
  searchButtonText = 'Search',
  downloadButtonText = 'Download Excel',
}: DateRangeFilterProps) => {
  // Validate search criteria
  const isValidSearch = useMemo(() => {
    // Check date range validity
    const hasValidDateRange = startDate && endDate && startDate <= endDate && endDate <= new Date();

    // Check additional fields
    const hasAdditionalFieldValues = additionalFields.some(
      (field) => field.value && typeof field.value === 'string' && field.value.trim().length > 0
    );

    // Custom validation if provided
    if (customValidation) {
      return customValidation();
    }

    // If date range is required, check only date range
    if (requireDateRange) {
      return !!hasValidDateRange;
    }

    // If date range is not required, check if we have date range OR additional fields
    return !!(hasValidDateRange || hasAdditionalFieldValues);
  }, [startDate, endDate, additionalFields, requireDateRange, customValidation]);

  // Date validation error messages
  const getDateErrorMessage = useMemo(() => {
    if (startDate && endDate) {
      if (startDate > endDate) return 'Start date must be before end date';
      if (endDate > new Date()) return 'End date cannot be in the future';
    }
    return null;
  }, [startDate, endDate]);

  // Calculate grid sizes for responsive layout
  const getGridSizes = () => {
    const totalAdditionalFields = additionalFields.length;
    const showButtons = showSearchButton || showDownloadButton;

    if (!showButtons) {
      // No buttons, distribute space between date range and fields
      if (totalAdditionalFields === 0) {
        return { dateRange: 12 };
      }
      if (totalAdditionalFields === 1) {
        return { dateRange: 8, field: 4 };
      }
      const fieldSize = Math.floor((12 - 6) / totalAdditionalFields);
      return { dateRange: 6, field: fieldSize };
    }

    if (totalAdditionalFields === 0) {
      // Only date range and buttons
      return {
        dateRange: 8,
        buttons: 4,
      };
    }
    if (totalAdditionalFields === 1) {
      // Date range + 1 field + buttons
      return {
        dateRange: 6,
        field: 3,
        buttons: 3,
      };
    }
    // Date range + multiple fields + buttons
    const fieldSize = Math.floor((12 - 6 - 3) / totalAdditionalFields);
    return {
      dateRange: 6,
      field: fieldSize,
      buttons: 3,
    };
  };

  const gridSizes = getGridSizes();

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent sx={{ pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarIcon color="primary" />
            {title}
          </Typography>
        </Box>

        <Grid container spacing={2} alignItems="flex-end">
          {/* Date Range Section */}
          <Grid item xs={12} md={gridSizes.dateRange}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Stack direction="row" spacing={1.5}>
                <DatePicker
                  label="Start Date"
                  value={startDate ? dayjs(startDate) : null}
                  format="MMM DD, YYYY"
                  onChange={(date: Dayjs | null) => {
                    if (date) {
                      onStartDateChange(date.toDate());
                    }
                  }}
                  maxDate={dayjs()}
                  slotProps={{
                    textField: {
                      size: 'small',
                      fullWidth: true,
                      error: !!getDateErrorMessage,
                    },
                  }}
                />
                <DatePicker
                  label="End Date"
                  value={endDate ? dayjs(endDate) : null}
                  format="MMM DD, YYYY"
                  onChange={(date: Dayjs | null) => {
                    if (date) {
                      onEndDateChange(date.toDate());
                    }
                  }}
                  maxDate={dayjs()}
                  minDate={startDate ? dayjs(startDate) : undefined}
                  slotProps={{
                    textField: {
                      size: 'small',
                      fullWidth: true,
                      error: !!getDateErrorMessage,
                    },
                  }}
                />
              </Stack>
            </LocalizationProvider>
          </Grid>

          {/* Additional Fields */}
          {additionalFields.map((field) => (
            <Grid item xs={12} md={field.gridSize || gridSizes.field} key={field.key}>
              {field.type === 'select' && field.options ? (
                <FilterSelect
                  label={field.label}
                  value={field.value || null}
                  size="small"
                  options={field.options}
                  placeholder={field.placeholder}
                  onChange={(value) => field.onChange(value as string || '')}
                />
              ) : (
                <TextField
                  size="small"
                  fullWidth
                  label={field.label}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  InputProps={
                    field.icon
                      ? {
                        startAdornment: field.icon,
                      }
                      : undefined
                  }
                />
              )}
            </Grid>
          ))}

          {/* Action Buttons */}
          {(showSearchButton || showDownloadButton) && (
            <Grid item xs={12} md={gridSizes.buttons}>
              <Stack direction="row" spacing={1}>
                {showSearchButton && (
                  <Button
                    variant="contained"
                    startIcon={isLoading ? <CircularProgress size={16} /> : <SearchIcon />}
                    onClick={onSearch}
                    disabled={!isValidSearch || isLoading}
                    fullWidth
                    size="small"
                  >
                    {isLoading ? 'Searching...' : searchButtonText}
                  </Button>
                )}
                {showDownloadButton && (
                  <Button
                    variant="outlined"
                    startIcon={isDownloading ? <CircularProgress size={16} /> : <DownloadIcon />}
                    onClick={onDownload}
                    disabled={!isValidSearch || isDownloading}
                    color="success"
                    size="small"
                    sx={{ minWidth: 'auto', px: 1.5 }}
                  >
                    {isDownloading ? '...' : downloadButtonText}
                  </Button>
                )}
              </Stack>
            </Grid>
          )}
        </Grid>

        {/* Error and Warning Messages */}
        {getDateErrorMessage && (
          <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
            {getDateErrorMessage}
          </Typography>
        )}

        {!isValidSearch && (
          <Typography variant="caption" color="warning.main" sx={{ mt: 1, display: 'block' }}>
            {(() => {
              if (requireDateRange) {
                return 'Please provide a valid date range to search.';
              }
              if (additionalFields.length > 0) {
                return `Please provide either a valid date range or ${additionalFields.map((f) => f.label.toLowerCase()).join(', ')} to search.`;
              }
              return 'Please provide a valid date range to search.';
            })()}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default DateRangeFilter;
