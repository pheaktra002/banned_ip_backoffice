import PatientVitalSignError from "./patient-vital-sign-error";
import PatientVitalSignTable from "./patient-vital-sign-table";
import PatientVitalSignLoading from "./patient-vital-sign-loading";
import { PatientVitalSign } from "../types/patient-vital-sign.types";
import PatientVitalSignEmptyState from "./patient-vital-sign-empty-state";


interface PatientVitalSignResultsProps {
    data: PatientVitalSign[];
    isLoading: boolean;
    error: string | null;
}

const PatientVitalSignResults = ({
    data,
    isLoading,
    error,
}: PatientVitalSignResultsProps) => {
    const renderContent = () => {
        if (isLoading) {
            return <PatientVitalSignLoading />;
        }

        if (error) {
            return <PatientVitalSignError error={error} />;
        }

        if (data.length === 0) {
            return <PatientVitalSignEmptyState />;
        }

        return <PatientVitalSignTable data={data} />;
    };

    return (
        renderContent()
    );
};

export default PatientVitalSignResults; 