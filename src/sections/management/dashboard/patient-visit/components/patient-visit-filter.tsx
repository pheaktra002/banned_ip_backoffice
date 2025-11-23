import { Person as DoctorIcon, Business as ClinicIcon } from '@mui/icons-material';

import { useAutoSearchFilter } from 'src/hooks/use-auto-search-filter';

import { useClinicLookup } from 'src/api/lookup/use-clinic-lookup';
import { useDoctorLookup } from 'src/api/lookup/use-doctor-lookup';

import DateRangeFilter from 'src/components/shared/filters/date-range-filter';

interface PatientVisitFilterProps {
    startDate: Date | null;
    endDate: Date | null;
    clinic: string;
    doctor: string;
    isLoading: boolean;
    isDownloading: boolean;
    onStartDateChange: (date: Date | null) => void;
    onEndDateChange: (date: Date | null) => void;
    onClinicChange: (clinic: string) => void;
    onDoctorChange: (doctor: string) => void;
    onSearch: () => void;
    onDownload: () => void;
}

const PatientVisitFilter = ({
    startDate,
    endDate,
    clinic,
    doctor,
    isLoading,
    isDownloading,
    onStartDateChange,
    onEndDateChange,
    onClinicChange,
    onDoctorChange,
    onSearch,
    onDownload,
}: PatientVisitFilterProps) => {
    // Use the auto-search hook with debouncing for clinic and doctor filters
    useAutoSearchFilter({
        startDate,
        endDate,
        onStartDateChange,
        onEndDateChange,
        onSearch,
        additionalSearchFields: { clinic, doctor },
        debounceMs: 500, // 500ms debounce for clinic and doctor search
        autoSearchOnMount: true,
    });

    const { searchList: clinicList } = useClinicLookup();
    const { searchList: doctorList } = useDoctorLookup();

    return (
        <DateRangeFilter
            title="Visit Search Filters"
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
            additionalFields={[
                {
                    key: 'clinic',
                    label: 'Clinic',
                    placeholder: 'Select clinic',
                    value: clinic,
                    onChange: onClinicChange,
                    type: 'select',
                    options: clinicList,
                    icon: <ClinicIcon
                        fontSize="small"
                        sx={{ mr: 1, color: 'text.secondary' }}
                    />,
                    gridSize: 4,
                },
                {
                    key: 'doctor',
                    label: 'Doctor',
                    placeholder: 'Select doctor',
                    value: doctor,
                    onChange: onDoctorChange,
                    type: 'select',
                    options: doctorList,
                    icon: <DoctorIcon
                        fontSize="small"
                        sx={{ mr: 1, color: 'text.secondary' }}
                    />,
                    gridSize: 4,
                },
            ]}
        />
    );
};

export default PatientVisitFilter; 