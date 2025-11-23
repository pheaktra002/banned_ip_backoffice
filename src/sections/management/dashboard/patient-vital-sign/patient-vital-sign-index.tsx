import { useState } from 'react';

import { paths } from 'src/routes/paths';

import MyContainer from 'src/components/customize/my-container';

import { usePatientVitalSignApi } from './hooks/use-patient-vital-sign-api';
import { PatientVitalSignFilter, PatientVitalSignResults } from './components';

const PatientVitalSignIndex = () => {
    // State management
    const [startDate, setStartDate] = useState<Date | null>(new Date());
    const [endDate, setEndDate] = useState<Date | null>(new Date());

    // API hook
    const {
        data,
        isLoading,
        isDownloading,
        error,
        handleSearch,
        handleDownloadExcel,
    } = usePatientVitalSignApi();

    // Event handlers
    const onSearch = () => handleSearch(startDate, endDate);
    const onDownload = () => handleDownloadExcel(startDate, endDate);

    return (
        <MyContainer
            title="Patient Vital Sign Reports"
            path={paths.management.dashboard.patientVitalSign}
            action={
                <PatientVitalSignFilter
                    startDate={startDate}
                    endDate={endDate}
                    isLoading={isLoading}
                    isDownloading={isDownloading}
                    onStartDateChange={setStartDate}
                    onEndDateChange={setEndDate}
                    onSearch={onSearch}
                    onDownload={onDownload}
                />
            }
        >
            <PatientVitalSignResults
                data={data}
                isLoading={isLoading}
                error={error}
            />
        </MyContainer>
    );
};

export default PatientVitalSignIndex;