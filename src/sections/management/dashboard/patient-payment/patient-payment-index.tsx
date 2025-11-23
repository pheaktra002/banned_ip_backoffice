import { useState } from 'react';

import { paths } from 'src/routes/paths';

import MyContainer from 'src/components/customize/my-container';

import { usePatientPaymentApi } from './hooks/use-patient-payment-api';
import { PatientPaymentFilter, PatientPaymentResults } from './components';

const PatientPaymentIndex = () => {
    // State management
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [patientCode, setPatientCode] = useState<string>('');

    // API hook
    const {
        data,
        isLoading,
        isDownloading,
        error,
        handleSearch,
        handleDownloadExcel,
    } = usePatientPaymentApi();

    // Event handlers
    const onSearch = () => handleSearch(startDate, endDate, patientCode);
    const onDownload = () => handleDownloadExcel(startDate, endDate, patientCode);

    return (
        <MyContainer
            title="Patient Payment Reports"
            path={paths.management.dashboard.patientPayment}
            action={
                <PatientPaymentFilter
                    startDate={startDate}
                    endDate={endDate}
                    patientCode={patientCode}
                    isLoading={isLoading}
                    isDownloading={isDownloading}
                    onStartDateChange={setStartDate}
                    onEndDateChange={setEndDate}
                    onPatientCodeChange={setPatientCode}
                    onSearch={onSearch}
                    onDownload={onDownload}
                />
            }
        >
            <PatientPaymentResults
                data={data}
                isLoading={isLoading}
                error={error}
            />
        </MyContainer>
    );
};

export default PatientPaymentIndex;