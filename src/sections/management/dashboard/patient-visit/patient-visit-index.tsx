import { useState } from 'react';

import { paths } from 'src/routes/paths';

import MyContainer from 'src/components/customize/my-container';

import { usePatientVisitApi } from './hooks/use-patient-visit-api';
import { PatientVisitFilter, PatientVisitResults } from './components';

const PatientVisitIndex = () => {
  // State management
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const [clinic, setClinic] = useState<string>('');
  const [doctor, setDoctor] = useState<string>('');

  // API hook
  const {
    data,
    isLoading,
    isDownloading,
    error,
    handleSearch,
    handleDownloadExcel,
  } = usePatientVisitApi();

  // Event handlers
  const onSearch = () => handleSearch(startDate, endDate, clinic, doctor);
  const onDownload = () => handleDownloadExcel(startDate, endDate, clinic, doctor);

  return (
    <MyContainer
      title="Patient Visit Reports"
      path={paths.management.dashboard.patientVisit}
      action={
        <PatientVisitFilter
          startDate={startDate}
          endDate={endDate}
          clinic={clinic}
          doctor={doctor}
          isLoading={isLoading}
          isDownloading={isDownloading}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onClinicChange={setClinic}
          onDoctorChange={setDoctor}
          onSearch={onSearch}
          onDownload={onDownload}
        />
      }
    >
      <PatientVisitResults
        data={data}
        isLoading={isLoading}
        error={error}
      />
    </MyContainer >
  );
};

export default PatientVisitIndex;