import PatientPaymentError from "./patient-payment-error";
import PatientPaymentTable from "./patient-payment-table";
import PatientPaymentLoading from "./patient-payment-loading";
import { PatientPayment } from "../types/patient-payment.types";
import PatientPaymentEmptyState from "./patient-payment-empty-state";


interface PatientPaymentResultsProps {
    data: PatientPayment[];
    isLoading: boolean;
    error: string | null;
}

const PatientPaymentResults = ({
    data,
    isLoading,
    error,
}: PatientPaymentResultsProps) => {
    const renderContent = () => {
        if (isLoading) {
            return <PatientPaymentLoading />;
        }

        if (error) {
            return <PatientPaymentError error={error} />;
        }

        if (data.length === 0) {
            return <PatientPaymentEmptyState />;
        }

        return <PatientPaymentTable data={data} />;
    };

    return (
        renderContent()
    );
};

export default PatientPaymentResults; 