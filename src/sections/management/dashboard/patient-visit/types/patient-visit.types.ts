export interface PatientVisit {
    patient_code: string;
    patient_name: string;
    campus: string;
    division: string;
    clinic_name: string;
    doctor_name: string;
    gender: string;
    age: string;
    check_in_date: number; // timestamp
    check_out_date: number | null;
    is_treated: boolean;
    is_vital_sign: boolean;
    occupation: string;
    patient_complaint: string;
    progress_note: string;
    membership_type: string;
} 