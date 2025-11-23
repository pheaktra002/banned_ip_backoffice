import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Close, FilterList, FileDownload } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Box,
  Modal,
  Paper,
  Stack,
  Avatar,
  Button,
  Divider,
  TextField,
  Typography,
  IconButton,
} from '@mui/material';

import FormProvider from 'src/components/hook-form';

import FilterSelect from './excel-filter-select';
import type { ReportType, FilterConfig, ExcelSection } from '../types/filter-types';

// Updated to handle dynamic filters
interface DynamicFilterData {
  [key: string]: any;
}

// Keep old interface for backward compatibility
interface FilterData {
  startDate: Date | null;
  endDate: Date | null;
}

interface ExcelFilterModalProps {
  open: boolean;
  selectedSection: ExcelSection | null;
  selectedReport: ReportType | null;
  filterData: DynamicFilterData | FilterData;
  isDownloading: boolean;
  onClose: () => void;
  onFilterChange: (filterData: DynamicFilterData | FilterData) => void;
  onDownload: () => void;
}

const ExcelFilterModal: React.FC<ExcelFilterModalProps> = ({
  open,
  selectedSection,
  selectedReport,
  filterData,
  isDownloading,
  onClose,
  onFilterChange,
  onDownload,
}) => {
  const methods = useForm({
    defaultValues: filterData,
    mode: 'onChange',
  });

  const { handleSubmit, setValue, reset, getValues, watch } = methods;

  // Initialize form when modal opens or filterData changes
  useEffect(() => {
    if (open) {
      reset(filterData);
    }
  }, [open, filterData, reset]);

  // Handle filter value changes
  const handleFilterChange = (filterId: string, value: any) => {
    setValue(filterId, value);
    // Immediately update parent state to keep it in sync
    const currentFormData = getValues();
    onFilterChange({ ...currentFormData, [filterId]: value });
  };

  // Handle form submission (download)
  const onSubmit = async () => {
    const isValid = await methods.trigger();
    if (isValid) {
      onDownload();
    }
  };

  // Render filter field based on type
  const renderFilterField = (filterConfig: FilterConfig) => {
    const currentValue = watch(filterConfig.id) ?? filterConfig.defaultValue ?? '';

    switch (filterConfig.type) {
      case 'date':
        return (
          <LocalizationProvider dateAdapter={AdapterDayjs} key={filterConfig.id}>
            <DatePicker
              label={filterConfig.label}
              format="MMM DD, YYYY"
              value={currentValue ? dayjs(currentValue) : null}
              maxDate={dayjs()}
              onChange={(date: Dayjs | null) => {
                handleFilterChange(filterConfig.id, date ? date.toDate() : null);
              }}
              slotProps={{
                textField: {
                  size: 'small',
                  fullWidth: true,
                  placeholder: filterConfig.placeholder,
                  required: filterConfig.required, // Add required prop
                  error: !!methods.formState.errors[filterConfig.id], // Show error state
                  helperText: methods.formState.errors[filterConfig.id]?.message as string, // Show error message
                },
              }}
            />
          </LocalizationProvider>
        );
      case 'select':
        return (
          <FilterSelect
            key={filterConfig.id}
            label={filterConfig.label}
            value={currentValue}
            options={filterConfig.options || []}
            placeholder={filterConfig.placeholder}
            onChange={(value) => handleFilterChange(filterConfig.id, value)}
          />
        );

      case 'text':
        return (
          <TextField
            key={filterConfig.id}
            label={filterConfig.label}
            value={currentValue}
            onChange={(e) => handleFilterChange(filterConfig.id, e.target.value)}
            placeholder={filterConfig.placeholder}
            size="small"
            fullWidth
          />
        );

      case 'number':
        return (
          <TextField
            key={filterConfig.id}
            label={filterConfig.label}
            type="number"
            value={currentValue}
            onChange={(e) => handleFilterChange(filterConfig.id, Number(e.target.value))}
            placeholder={filterConfig.placeholder}
            size="small"
            fullWidth
          />
        );

      default:
        return null;
    }
  };

  // Legacy date filters for reports without filter configuration
  const renderLegacyDateFilters = () => (
    <Stack direction="row" spacing={2}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label="Start Date"
          format="MMM DD, YYYY"
          value={watch('startDate') ? dayjs(watch('startDate')) : null}
          maxDate={dayjs()}
          onChange={(date: Dayjs | null) => {
            handleFilterChange('startDate', date ? date.toDate() : null);
          }}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
              required: true,
              error: !!methods.formState.errors.startDate,
              helperText: methods.formState.errors.startDate?.message as string,
            },
          }}
        />

        <DatePicker
          label="End Date"
          format="MMM DD, YYYY"
          value={watch('endDate') ? dayjs(watch('endDate')) : null}
          maxDate={dayjs()}
          onChange={(date: Dayjs | null) => {
            handleFilterChange('endDate', date ? date.toDate() : null);
          }}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
              required: true,
              error: !!methods.formState.errors.endDate,
              helperText: methods.formState.errors.endDate?.message as string,
            },
          }}
        />
      </LocalizationProvider>
    </Stack>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Paper
        sx={{
          width: '90%',
          maxWidth: 500,
          p: 4,
          borderRadius: 2,
          outline: 'none',
        }}
      >
        <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
          {/* Header */}
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              {selectedSection && (
                <Avatar sx={{ backgroundColor: selectedSection.color }}>
                  {selectedSection.icon}
                </Avatar>
              )}
              <Box>
                <Typography variant="h6">{selectedReport?.name}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {selectedSection?.title} • {selectedReport?.description}
                </Typography>
              </Box>
            </Stack>
            <IconButton onClick={onClose}>
              <Close />
            </IconButton>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {/* Filters */}
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Stack spacing={3}>
              <Box>
                <Typography
                  variant="subtitle2"
                  gutterBottom
                  sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                >
                  <FilterList fontSize="small" />
                  Filters
                </Typography>

                {selectedReport?.filters ? (
                  <Stack spacing={2}>
                    {selectedReport.filters.map((filterConfig) => renderFilterField(filterConfig))}
                  </Stack>
                ) : (
                  renderLegacyDateFilters()
                )}
              </Box>

              {/* Buttons */}
              <Stack direction="row" spacing={2} sx={{ pt: 2 }}>
                <Button variant="outlined" fullWidth onClick={onClose} disabled={isDownloading}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  startIcon={<FileDownload />}
                  disabled={isDownloading}
                  sx={{
                    backgroundColor: selectedSection?.color,
                    '&:hover': {
                      backgroundColor: selectedSection?.color,
                      filter: 'brightness(0.9)',
                    },
                  }}
                >
                  {isDownloading ? 'Downloading...' : 'Download Excel'}
                </Button>
              </Stack>
            </Stack>
          </LocalizationProvider>
        </FormProvider>
      </Paper>
    </Modal>
  );
};

export default ExcelFilterModal;
