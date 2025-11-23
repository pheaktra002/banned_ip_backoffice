export interface PatientVitalSign {
    patient_code: string | null;
    patient_name: string;
    gender: string;
    age: string;
    weight: number;
    height: number;
    temperature: number;
    bp_left: string;
    bp_right: string;
    pulse: number;
    rr: number; // respiratory rate
    sao2: string; // oxygen saturation
    bmi: number;
    check_in_date: number; // timestamp
    chief_complaint: string;
    created_by: string;
} 