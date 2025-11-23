import PatientVisitTable from './patient-visit-table';
import PatientVisitError from './patient-visit-error';
import PatientVisitLoading from './patient-visit-loading';
import { PatientVisit } from '../types/patient-visit.types';
import PatientVisitEmptyState from './patient-visit-empty-state';

interface PatientVisitResultsProps {
  data: PatientVisit[];
  isLoading: boolean;
  error: string | null;
}

const PatientVisitResults = ({
  data,
  isLoading,
  error,
}: PatientVisitResultsProps) => {
  const renderContent = () => {
    if (isLoading) {
      return <PatientVisitLoading />;
    }

    if (error) {
      return <PatientVisitError error={error} />;
    }

    if (data.length === 0) {
      return <PatientVisitEmptyState />;
    }

    return <PatientVisitTable data={data} />;
  };

  return (
    renderContent() 
  );
};

export default PatientVisitResults; 