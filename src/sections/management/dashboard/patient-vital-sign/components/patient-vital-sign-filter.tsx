import { useAutoSearchFilter } from 'src/hooks/use-auto-search-filter';

import DateRangeFilter from 'src/components/shared/filters/date-range-filter';

interface PatientVitalSignFilterProps {
    startDate: Date | null;
    endDate: Date | null;
    isLoading: boolean;
    isDownloading: boolean;
    onStartDateChange: (date: Date | null) => void;
    onEndDateChange: (date: Date | null) => void;
    onSearch: () => void;
    onDownload: () => void;
}

const PatientVitalSignFilter = ({
    startDate,
    endDate,
    isLoading,
    isDownloading,
    onStartDateChange,
    onEndDateChange,
    onSearch,
    onDownload,
}: PatientVitalSignFilterProps) => {
    // Use the auto-search hook
    useAutoSearchFilter({
        startDate,
        endDate,
        onStartDateChange,
        onEndDateChange,
        onSearch,
        autoSearchOnMount: true,
    });

    return (
        <DateRangeFilter
            title="Date Range Filter"
            startDate={startDate}
            endDate={endDate}
            isLoading={isLoading}
            isDownloading={isDownloading}
            onStartDateChange={onStartDateChange}
            onEndDateChange={onEndDateChange}
            onSearch={onSearch}
            onDownload={onDownload}
            requireDateRange
            showSearchButton={false}
            showDownloadButton
            downloadButtonText="Download Excel"
        />
    );
};

export default PatientVitalSignFilter; 