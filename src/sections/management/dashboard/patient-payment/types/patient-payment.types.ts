export interface PatientPayment {
    invoice_number: string;
    invoice_date: number; // timestamp
    patient_code: string;
    patient_name: string;
    staff_card_id?: string | null;
    age?: string;
    sex?: string;
    date_of_birth?: string;
    position?: string | null;
    payment_method?: string | null;
    total_amount: number;
    total_amount_due: number;
    total_amount_paid: number;
    discount_amount?: number;
    membership_type?: string;
    campus?: string;
    invoice_status?: string;
    department?: string;
    insurance_name?: string;
    notes?: string;
} 