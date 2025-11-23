import { AccountBox as PatientIcon } from '@mui/icons-material';

import { useAutoSearchFilter } from 'src/hooks/use-auto-search-filter';

import DateRangeFilter from 'src/components/shared/filters/date-range-filter';

interface PatientPaymentFilterProps {
  startDate: Date | null;
  endDate: Date | null;
  patientCode: string;
  isLoading: boolean;
  isDownloading: boolean;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  onPatientCodeChange: (code: string) => void;
  onSearch: () => void;
  onDownload: () => void;
}

const PatientPaymentFilter = ({
  startDate,
  endDate,
  patientCode,
  isLoading,
  isDownloading,
  onStartDateChange,
  onEndDateChange,
  onPatientCodeChange,
  onSearch,
  onDownload,
}: PatientPaymentFilterProps) => {
  // Use the auto-search hook with debouncing for patient code
  useAutoSearchFilter({
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onSearch,
    additionalSearchFields: { patientCode },
    debounceMs: 1000, // 1 second debounce for patient code search
    autoSearchOnMount: true,
  });

  return (
    <DateRangeFilter
      title="Payment Search Filters"
      startDate={startDate}
      endDate={endDate}
      isLoading={isLoading}
      isDownloading={isDownloading}
      onStartDateChange={onStartDateChange}
      onEndDateChange={onEndDateChange}
      onSearch={onSearch}
      onDownload={onDownload}
      requireDateRange={false}
      showSearchButton={false}
      showDownloadButton
      additionalFields={[
        {
          key: 'patientCode',
          label: 'Patient Code',
          placeholder: 'Enter patient code',
          value: patientCode,
          onChange: onPatientCodeChange,
          icon: <PatientIcon
            fontSize="small"
            sx={{ mr: 1, color: 'text.secondary' }}
          />,
          gridSize: 4,
        },
      ]}
    />
  );
};

export default PatientPaymentFilter; 